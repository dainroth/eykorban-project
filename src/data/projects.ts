export interface Project {
  title: string;
  description: string;
  tags: string[];
  color: string;
  link: string;
  image: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Loffy Store",
    description:
      "Our partner store for aesthetic stationery and lifestyle goods.",
    tags: ["Top-Up", "Partner"],
    color: "#4ECDC4",
    link: "https://loffystore.com/",
    image: "/assets/loffy.png",
  },
];
