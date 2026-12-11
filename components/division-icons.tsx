import React from "react";
import { FolderKanban } from "lucide-react";

export interface DivisionIconProps {
  size?: number;
  className?: string;
}

export function SoftwareLogo({ size = 24, className = "" }: DivisionIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M42 40L14 58L44 74L56 26L86 42L58 60"
        stroke="currentColor"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EmbeddedLogo({ size = 24, className = "" }: DivisionIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Core chip */}
      <rect
        x="29"
        y="29"
        width="42"
        height="42"
        rx="6"
        stroke="currentColor"
        strokeWidth="9"
      />
      {/* Top pins */}
      <path d="M50 24V12" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M38 24V15C38 13 36.5 12 34 12" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M62 24V15C62 13 63.5 12 66 12" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      {/* Bottom pins */}
      <path d="M50 76V88" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M38 76V85C38 87 36.5 88 34 88" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M62 76V85C62 87 63.5 88 66 88" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      {/* Left pins */}
      <path d="M24 50H12" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M24 38H15C13 38 12 36.5 12 34" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M24 62H15C13 62 12 63.5 12 66" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      {/* Right pins */}
      <path d="M76 50H88" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M76 38H85C87 38 88 36.5 88 34" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M76 62H85C87 62 88 63.5 88 66" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  );
}

export function NetworkingLogo({ size = 24, className = "" }: DivisionIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 76L40 42L62 68L84 24"
        stroke="currentColor"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="76" r="10.5" fill="currentColor" />
      <circle cx="40" cy="42" r="10.5" fill="currentColor" />
      <circle cx="62" cy="68" r="10.5" fill="currentColor" />
      <circle cx="84" cy="24" r="10.5" fill="currentColor" />
    </svg>
  );
}

export function MultimediaLogo({ size = 24, className = "" }: DivisionIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 108 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Infinity Play + Circle frame */}
      <path
        d="M14 31C14 27.5 18 25.5 21 27.5L56 54C60 57 65 71 74 71C85 71 94 61.5 94 50C94 38.5 85 29 74 29C63 29 56 41 48 48L21 72.5C18 74.5 14 72.5 14 69V31Z"
        stroke="currentColor"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Camera aperture blades inside right circle (cx=74, cy=50) */}
      <g fill="currentColor">
        <path d="M74 36L79 44.5H69L74 36Z" transform="rotate(15 74 50)" />
        <path d="M74 36L79 44.5H69L74 36Z" transform="rotate(75 74 50)" />
        <path d="M74 36L79 44.5H69L74 36Z" transform="rotate(135 74 50)" />
        <path d="M74 36L79 44.5H69L74 36Z" transform="rotate(195 74 50)" />
        <path d="M74 36L79 44.5H69L74 36Z" transform="rotate(255 74 50)" />
        <path d="M74 36L79 44.5H69L74 36Z" transform="rotate(315 74 50)" />
      </g>
    </svg>
  );
}

export function DivisionLogo({
  slug,
  iconName,
  size = 24,
  className = "",
}: {
  slug?: string;
  iconName?: string;
  size?: number;
  className?: string;
}) {
  const s = slug?.toLowerCase() || "";
  if (s.includes("software")) return <SoftwareLogo size={size} className={className} />;
  if (s.includes("embedded")) return <EmbeddedLogo size={size} className={className} />;
  if (s.includes("network")) return <NetworkingLogo size={size} className={className} />;
  if (s.includes("multimedia")) return <MultimediaLogo size={size} className={className} />;

  switch (iconName) {
    case "AppWindow":
      return <SoftwareLogo size={size} className={className} />;
    case "Cpu":
      return <EmbeddedLogo size={size} className={className} />;
    case "Network":
      return <NetworkingLogo size={size} className={className} />;
    case "Clapperboard":
      return <MultimediaLogo size={size} className={className} />;
    default:
      return <FolderKanban size={size} className={className} />;
  }
}
