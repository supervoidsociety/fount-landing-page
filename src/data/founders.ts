export interface FounderItem {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  githubHandle: string;
  githubUrl: string;
  avatarUrl: string;
  frameClass: "frame-arch" | "frame-stele";
  highlightClass: "figma-hl-blue" | "figma-hl-purple";
  accentHoverClass: string;
}

export const FOUNDERS_SECTION = {
  titleFirst: "Meet the",
  titleSecond: "Founders",
} as const;

export const FOUNDERS_CONTENT: readonly FounderItem[] = [
  {
    id: "andika",
    name: "Andika Dinata",
    firstName: "Andika",
    lastName: "Dinata",
    role: "Co-Founder",
    githubHandle: "@andika0x10",
    githubUrl: "https://github.com/andika0x10",
    avatarUrl: "https://avatars.githubusercontent.com/u/73385158?v=4",
    frameClass: "frame-arch",
    highlightClass: "figma-hl-blue",
    accentHoverClass: "hover:text-figma-blue",
  },
  {
    id: "aqil",
    name: "Aqil Fadhil Murbantresna",
    firstName: "Aqil Fadhil",
    lastName: "Murbantresna",
    role: "Co-Founder",
    githubHandle: "@aqilfadhil1225",
    githubUrl: "https://github.com/aqilfadhil1225",
    avatarUrl: "https://avatars.githubusercontent.com/u/154386191?v=4",
    frameClass: "frame-stele",
    highlightClass: "figma-hl-purple",
    accentHoverClass: "hover:text-figma-purple",
  },
] as const;
