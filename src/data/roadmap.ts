export interface RoadmapItem {
  status: string;
  date: string;
  title: string;
  desc: string;
  color: string;
}

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    status: "Completed",
    date: "March 2026",
    title: "Project Foundation",
    desc: "Next.js & Supabase infrastructure set up with real-time wheel physics.",
    color: "#4CAF50",
  },
  {
    status: "In Progress",
    date: "April 2026",
    title: "Global Leaderboards",
    desc: "Implementing a 'Most Spun' dashboard using Supabase real-time subscriptions.",
    color: "#e67e56",
  },
  {
    status: "Coming Soon",
    date: "June 2026",
    title: "Mobile App Wrapper",
    desc: "Creating a PWA experience for seamless mobile spinning.",
    color: "#9ca3af",
  },
];
