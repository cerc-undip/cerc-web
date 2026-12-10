import { neon } from "@neondatabase/serverless";

export interface LmsMemberPreview {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface LmsMembersByDivision {
  membersBySlug: Record<string, LmsMemberPreview[]>;
  countsBySlug: Record<string, number>;
}

const DIVISION_SLUG_MAP: Record<string, string> = {
  SOFTWARE: "software",
  EMBEDDED: "embedded",
  MULTIMEDIA: "multimedia",
  NETWORKING: "network",
  NETWORK: "network",
};

const SLUG_TO_LMS_DIVISIONS: Record<string, string[]> = {
  software: ["SOFTWARE"],
  embedded: ["EMBEDDED"],
  multimedia: ["MULTIMEDIA"],
  network: ["NETWORKING", "NETWORK"],
  networking: ["NETWORKING", "NETWORK"],
};

const SLUG_TO_DISPLAY_NAME: Record<string, string> = {
  software: "Software",
  embedded: "Embedded",
  multimedia: "Multimedia",
  network: "Network",
};

export interface LmsMemberListItem {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
  divisionSlug: string;
  divisionName: string;
}

function normalizeUrl(url: string | null): string | null {
  const trimmed = url?.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Fetches paginated verified, non-banned members from the external CERC LMS database.
 * Returns null if unconfigured or unreachable.
 */
export async function fetchLmsMembersList({
  divisionSlug,
  page = 1,
  limit = 18,
}: {
  divisionSlug?: string;
  page?: number;
  limit?: number;
}): Promise<{ members: LmsMemberListItem[]; totalCount: number } | null> {
  const lmsUrl = process.env.LMS_DATABASE_URL;
  if (!lmsUrl) return null;

  try {
    const sql = neon(lmsUrl);
    const offset = Math.max(0, (page - 1) * limit);
    const targetDivisions = divisionSlug
      ? SLUG_TO_LMS_DIVISIONS[divisionSlug.toLowerCase()]
      : null;

    if (divisionSlug && !targetDivisions) {
      return { members: [], totalCount: 0 };
    }

    const rows = (
      targetDivisions
        ? await sql`
            SELECT id, name, image, "githubUrl", "linkedinUrl", role::text AS role, division::text AS division
            FROM "user"
            WHERE status = 'VERIFIED'
              AND (banned IS NULL OR banned = false)
              AND division::text = ANY(${targetDivisions})
              AND email NOT ILIKE '%@example.com'
              AND email NOT ILIKE 'test%'
              AND name NOT ILIKE '%test%'
            ORDER BY
              CASE role::text
                WHEN 'ADMIN' THEN 0
                WHEN 'MENTOR' THEN 1
                WHEN 'MEMBER' THEN 2
                ELSE 3
              END,
              "createdAt" ASC
            LIMIT ${limit} OFFSET ${offset}
          `
        : await sql`
            SELECT id, name, image, "githubUrl", "linkedinUrl", role::text AS role, division::text AS division
            FROM "user"
            WHERE status = 'VERIFIED'
              AND (banned IS NULL OR banned = false)
              AND division IS NOT NULL
              AND email NOT ILIKE '%@example.com'
              AND email NOT ILIKE 'test%'
              AND name NOT ILIKE '%test%'
            ORDER BY
              CASE role::text
                WHEN 'ADMIN' THEN 0
                WHEN 'MENTOR' THEN 1
                WHEN 'MEMBER' THEN 2
                ELSE 3
              END,
              "createdAt" ASC
            LIMIT ${limit} OFFSET ${offset}
          `
    ) as Array<{
      id: string;
      name: string;
      image: string | null;
      githubUrl: string | null;
      linkedinUrl: string | null;
      role: string | null;
      division: string;
    }>;

    const countRows = (
      targetDivisions
        ? await sql`
            SELECT count(*)::int AS total
            FROM "user"
            WHERE status = 'VERIFIED'
              AND (banned IS NULL OR banned = false)
              AND division::text = ANY(${targetDivisions})
              AND email NOT ILIKE '%@example.com'
              AND email NOT ILIKE 'test%'
              AND name NOT ILIKE '%test%'
          `
        : await sql`
            SELECT count(*)::int AS total
            FROM "user"
            WHERE status = 'VERIFIED'
              AND (banned IS NULL OR banned = false)
              AND division IS NOT NULL
              AND email NOT ILIKE '%@example.com'
              AND email NOT ILIKE 'test%'
              AND name NOT ILIKE '%test%'
          `
    ) as Array<{ total: number }>;

    const members: LmsMemberListItem[] = rows.map((row) => {
      const slug = DIVISION_SLUG_MAP[row.division.toUpperCase()] || "software";
      return {
        id: row.id,
        name: row.name,
        role: row.role || "MEMBER",
        imageUrl: row.image || "",
        githubUrl: normalizeUrl(row.githubUrl),
        linkedinUrl: normalizeUrl(row.linkedinUrl),
        divisionSlug: slug,
        divisionName: SLUG_TO_DISPLAY_NAME[slug] || row.division,
      };
    });

    return {
      members,
      totalCount: countRows[0]?.total ?? 0,
    };
  } catch (error) {
    console.error("Failed to fetch paginated LMS members:", error);
    return null;
  }
}

/**
 * Fetches verified, non-banned members from the external CERC LMS database
 * grouped by cerc-web division slug. Returns null if unconfigured or unreachable.
 */
export async function fetchLmsMembersByDivision(): Promise<LmsMembersByDivision | null> {
  const lmsUrl = process.env.LMS_DATABASE_URL;
  if (!lmsUrl) return null;

  try {
    const sql = neon(lmsUrl);
    const rows = (await sql`
      SELECT
        id,
        name,
        image,
        role::text AS role,
        division::text AS division
      FROM "user"
      WHERE status = 'VERIFIED'
        AND (banned IS NULL OR banned = false)
        AND division IS NOT NULL
        AND email NOT ILIKE '%@example.com'
        AND email NOT ILIKE 'test%'
        AND name NOT ILIKE '%test%'
      ORDER BY "createdAt" ASC
    `) as Array<{
      id: string;
      name: string;
      image: string | null;
      role: string | null;
      division: string;
    }>;

    const membersBySlug: Record<string, LmsMemberPreview[]> = {};
    const countsBySlug: Record<string, number> = {};

    for (const row of rows) {
      const slug = DIVISION_SLUG_MAP[row.division.toUpperCase()];
      if (!slug) continue;

      countsBySlug[slug] = (countsBySlug[slug] || 0) + 1;
      if (!membersBySlug[slug]) {
        membersBySlug[slug] = [];
      }
      if (membersBySlug[slug].length < 4) {
        membersBySlug[slug].push({
          id: row.id,
          name: row.name,
          role: row.role || "MEMBER",
          imageUrl: row.image || "",
        });
      }
    }

    return { membersBySlug, countsBySlug };
  } catch (error) {
    console.error("Failed to fetch LMS members:", error);
    return null;
  }
}
