import type React from "react";

export type IconName =
  | "phone"
  | "people"
  | "heart"
  | "bed"
  | "list"
  | "wall"
  | "key"
  | "clipboard"
  | "document"
  | "tools"
  | "mail"
  | "cap"
  | "truck"
  | "clean"
  | "floor"
  | "hammer"
  | "vacant"
  | "spray";

const paths: Record<IconName, React.ReactNode> = {
  phone: (
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>
  ),
  people: (
    <>
      <circle cx="8" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M2.5 20v-2c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5v2M14 14c.8-.7 1.8-1 3-1 2.5 0 4.5 2 4.5 4.5V20" />
    </>
  ),
  heart: (
    <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z" />
  ),
  bed: (
    <>
      <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/>
      <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/>
      <path d="M12 4v6"/>
      <path d="M2 18h20"/>
    </>
  ),
  list: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  wall: (
    <>
      <path d="M4 3h16v18H4Z" />
      <path d="m14 5-3 5 3 2-4 7M17 16l4 4" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="5" />
      <path d="m12 12 8-8M16 8l3 3M18 6l2 2" />
    </>
  ),
  clipboard: (
    <>
      <path d="M7 4H5v18h14V4h-2" />
      <rect x="8" y="2" width="8" height="5" rx="1" />
      <path d="M8 12h8M8 16h6" />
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
  tools: (
    <>
      <rect width="16" height="6" x="2" y="2" rx="2"/>
      <path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
      <rect width="4" height="6" x="8" y="16" rx="1"/>
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  cap:(
    <>
      <path d="M11.04 4.017a12 12 0 00-2.631 11.101"/>
      <path d="M5 16c3.298 0 6-3 10-3a8 8 0 016.81 3.799 1.33 1.33 0 01.19.701.5.5 0 01-.5.5c-.732.001-2.04-1.004-3.5-1-3.005.008-5.197 2.982-8 3-2.761 0-5-1.79-5-4-1.5 0-2.543-.664-2.713-1.3A8.5 8.5 0 1119 12.5a8.6 8.6 0 01-.131 1.496"/>
    </>
  ),
  truck: (
    <>
      <path d="M2 6h12v11H2ZM14 10h4l4 4v3h-8Z" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="19" r="2" />
    </>
  ),
  clean: (
    <>
      <path d="M13.5 10.5 22 2"/><path d="M14.734 13.841a2 2 0 00-.314-2.42L12.58 9.58a2 2 0 00-2.421-.314l-7.657 4.461A1 1 0 002.3 15.3l6.403 6.403a1 1 0 001.571-.204z"/>
      <path d="m5 18 2-2"/><path d="m7.699 10.7 5.602 5.601"/>
    </>
  ),
  floor:(
    <>
      <rect width="7" height="7" x="3" y="3" rx="1"/>
      <rect width="7" height="7" x="14" y="4" rx="1"/>
      <rect width="7" height="7" x="4" y="14" rx="1"/>
    </>
  ),
  hammer:(
    <>
      <path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"/>
      <path d="m18 15 4-4"/>
      <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>
    </>
  ),
  vacant: (
    <>
      <path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"/>
      <path d="M6 13h12"/><path d="M6 17h12"/>
    </>
  ),
  spray: (
    <>
      <path d="M3 3h.01"/>
      <path d="M7 5h.01"/>
      <path d="M11 7h.01"/>
      <path d="M3 7h.01"/>
      <path d="M7 9h.01"/>
      <path d="M3 11h.01"/>
      <rect width="4" height="4" x="15" y="5"/>
      <path d="m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2"/>
      <path d="m13 14 8-2"/>
      <path d="m13 19 8-2"/>
    </>
  )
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
