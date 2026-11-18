import type React from "react";

export type IconName =
  | "home"
  | "truck"
  | "heart"
  | "clean"
  | "vacant"
  | "people"
  | "sofa"
  | "bulb"
  | "door"
  | "window"
  | "curtain"
  | "garden"
  | "carry"
  | "building"
  | "tv"
  | "trash"
  | "escort"
  | "tools"
  | "water"
  | "question"
  | "phone"
  | "person"
  | "document"
  | "mail";

const paths: Record<IconName, React.ReactNode> = {
  home: (
    <>
      <path d="m3 11 9-7 9 7v10H3Z" />
      <path d="M9 21v-7h6v7" />
    </>
  ),
  truck: (
    <>
      <path d="M2 6h12v11H2ZM14 10h4l4 4v3h-8Z" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="19" r="2" />
    </>
  ),
  heart: (
    <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z" />
  ),
  clean: (
    <>
      <path d="M13.5 10.5 22 2"/><path d="M14.734 13.841a2 2 0 00-.314-2.42L12.58 9.58a2 2 0 00-2.421-.314l-7.657 4.461A1 1 0 002.3 15.3l6.403 6.403a1 1 0 001.571-.204z"/>
      <path d="m5 18 2-2"/><path d="m7.699 10.7 5.602 5.601"/>
    </>
  ),
  vacant: (
    <>
      <path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"/>
      <path d="M6 13h12"/><path d="M6 17h12"/>
    </>
  ),
  people: (
    <>
      <circle cx="8" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M2.5 20v-2c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5v2M14 14c.8-.7 1.8-1 3-1 2.5 0 4.5 2 4.5 4.5V20" />
    </>
  ),
  sofa: (
    <>
      <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/>
      <path d="M5 18v2"/><path d="M19 18v2"/>
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 22h4M8 14a6 6 0 1 1 8 0c-1 .8-1 2-1 2H9s0-1.2-1-2Z" />
    </>
  ),
  door: (
    <>
      <path d="M5 22V3h14v19M9 22V7h7v15" />
      <circle cx="14" cy="14" r=".5" />
    </>
  ),
  window: (
    <>
      <rect x="3" y="4" width="18" height="16" />
      <path d="M12 4v16M3 12h18" />
    </>
  ),
  curtain: (
    <>
      <path d="M4 3h16M6 3c0 7-2 9-2 18h7V3M18 3c0 7 2 9 2 18h-7V3" />
    </>
  ),
  garden: (
    <>
      <path d="M12 22v-8M12 16c-5 0-7-3-7-7 5 0 7 3 7 7ZM12 13c0-5 3-7 7-7 0 5-3 7-7 7Z" />
    </>
  ),
  carry: (
    <>
      <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/>
      <path d="m7 16.5-4.74-2.85"/>
      <path d="m7 16.5 5-3"/>
      <path d="M7 16.5v5.17"/>
      <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/>
      <path d="m17 16.5-5-3"/>
      <path d="m17 16.5 4.74-2.85"/>
      <path d="M17 16.5v5.17"/>
      <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"/>
      <path d="M12 8 7.26 5.15"/>
      <path d="m12 8 4.74-2.85"/>
      <path d="M12 13.5V8"/>
    </>
  ),
  building: (
    <>
      <path d="M11 10h2"/><path d="M19 21V10a7 7 0 00-14 0v11"/>
      <path d="M2 21h20"/><path d="M9 14h6"/>
    </>
  ),
  tv: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="1" />
      <path d="m8 3 4 3 4-3M9 22h6" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 15h10l1-15M10 11v7M14 11v7" />
    </>
  ),
  escort: (
    <>
      <circle cx="9" cy="6" r="3" />
      <path d="M3 21v-4c0-3 2.7-5 6-5s6 2 6 5v4M17 8h4M19 6v4" />
    </>
  ),
  tools: (
    <>
      <rect width="16" height="6" x="2" y="2" rx="2"/>
      <path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
      <rect width="4" height="6" x="8" y="16" rx="1"/>
    </>
  ),
  water: <path d="M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13Z" />,
  question: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.5 9a2.8 2.8 0 1 1 4 2.5c-1 .5-1.5 1-1.5 2M12 17h.01" />
    </>
  ),
  phone: (
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>
  ),
  person: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 22v-2c0-5 3.5-8 8-8s8 3 8 8v2" />
    </>
  ),
  document: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2"/>
      <path d="M7 8h8"/>
      <path d="M7 12h10"/>
      <path d="M7 16h6"/>
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
};

export default function Icon({
  name,
  size = 36,
}: {
  name: IconName;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
