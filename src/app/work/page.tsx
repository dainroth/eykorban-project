import type { Metadata } from "next";
import WorksContent from "@/components/work/WorksContent";

export const metadata: Metadata = {
  title: "Works",
  description: "Projects we've built and friends we collaborate with.",
};

export default function WorkPage() {
  return <WorksContent />;
}
