import { prisma } from "@/lib/db";
import { fetchLmsMembersByDivision } from "@/lib/lms-db";
import { LandingPage } from "@/components/home/landing-page";

export const revalidate = 60;

export default async function Page() {
  let divisions: Awaited<ReturnType<typeof fetchDivisions>> = [];

  try {
    const [fetchedDivisions, lmsData] = await Promise.all([
      fetchDivisions(),
      fetchLmsMembersByDivision(),
    ]);

    divisions = fetchedDivisions.map((div) => {
      if (!lmsData) return div;
      const slug = div.slug.toLowerCase();
      const lmsMembers = lmsData.membersBySlug[slug];
      const lmsCount = lmsData.countsBySlug[slug];

      if (!lmsMembers || lmsCount === undefined) return div;

      return {
        ...div,
        members: lmsMembers,
        _count: {
          ...div._count,
          members: lmsCount,
        },
      };
    });
  } catch (error) {
    console.error("Failed to fetch landing page data:", error);
  }

  return <LandingPage divisions={divisions} />;
}

async function fetchDivisions() {
  return prisma.division.findMany({
    orderBy: [{ order: "asc" }, { title: "asc" }],
    include: {
      projects: {
        take: 3,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          demoUrl: true,
          githubUrl: true,
        },
      },
      members: {
        take: 4,
        orderBy: { order: "asc" },
        select: {
          id: true,
          name: true,
          role: true,
          imageUrl: true,
        },
      },
      _count: { select: { projects: true, members: true } },
    },
  });
}