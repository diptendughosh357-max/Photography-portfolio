export interface TimelineMilestone {
  period: string;
  title: string;
  device?: string;
  summary: string;
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export interface EquipmentItem {
  index: string;
  period: string;
  name: string;
  role: string;
  note: string;
}

export const PHOTOGRAPHER = {
  name: "Diptendu Ghosh",
  monogram: "DG",
  title: "Photographer",
  location: "India",
  experienceType: "Personal photography",
  email: "flimedbyom1126@gmail.com",
  instagramHandle: "@_fraame.it_",
  instagramUrl: "https://www.instagram.com/_fraame.it_",
  heroIntro:
    "Exploring everyday light, quiet perspective, and natural moments through mobile photography since 2020.",
  aboutLead:
    "My photography began in 2020 with a Redmi 9 smartphone and a curiosity for noticing small details in ordinary spaces.",
  aboutBody: [
    "Since 2023, I have been photographing with an iQOO Z9 5G. Across these years of personal practice, my understanding of light, framing, and photographic technique has grown steadily through patience and observation.",
    "I occasionally edit my photographs using mobile editing applications, treating post-processing as an extension of learning rather than a substitute for seeing clearly in the moment.",
  ],
} as const;

export const JOURNEY_TIMELINE: TimelineMilestone[] = [
  {
    period: "2020",
    title: "First Frames",
    device: "Redmi 9",
    summary:
      "Started personal photography with a Redmi 9 smartphone, learning how framing and patience shape a photograph.",
  },
  {
    period: "2023 — Present",
    title: "Refining Technique",
    device: "iQOO Z9 5G",
    summary:
      "Transitioned to an iQOO Z9 5G while deepening my understanding of light, composition, and photographic techniques.",
  },
  {
    period: "Ongoing",
    title: "Observation & Editing",
    summary:
      "Continuing to experiment across genres, occasionally editing photographs on mobile as an evolving creative practice.",
  },
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    index: "01",
    title: "Observing everyday surroundings",
    description:
      "Paying attention to quiet textures, gestures, and fleeting arrangements present in ordinary environments.",
  },
  {
    index: "02",
    title: "Finding interesting compositions",
    description:
      "Working deliberately with lines, balance, and negative space before pressing the shutter.",
  },
  {
    index: "03",
    title: "Capturing natural moments",
    description:
      "Allowing scenes to unfold honestly rather than forcing staged perfection.",
  },
  {
    index: "04",
    title: "Exploring light and perspective",
    description:
      "Studying how direction, shadow, and subtle shifts in vantage point transform a subject.",
  },
  {
    index: "05",
    title: "Experimenting with mobile photography",
    description:
      "Using the immediacy and portability of a smartphone camera to stay responsive to passing moments.",
  },
  {
    index: "06",
    title: "Learning and improving continuously",
    description:
      "Treating every frame and occasional mobile edit as part of an ongoing study of craft.",
  },
];

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    index: "01",
    period: "Started in 2020",
    name: "Redmi 9",
    role: "First Camera",
    note: "Where the photography journey began—building visual instincts and foundational framing habits on a mobile camera.",
  },
  {
    index: "02",
    period: "Used since 2023",
    name: "iQOO Z9 5G",
    role: "Primary Camera",
    note: "Current everyday smartphone used to explore travel, street, portrait, architectural, and natural-light studies.",
  },
  {
    index: "03",
    period: "Post-Processing",
    name: "Mobile editing applications",
    role: "Editing Software",
    note: "Used occasionally for restrained tonal refinements while continuously learning and improving editing craft.",
  },
];
