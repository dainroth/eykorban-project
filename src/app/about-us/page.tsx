import type { Metadata } from "next";
import SmoothScroll from "@/components/providers/SmoothScroll";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the team behind Ey kor ban and see what we're building next.",
};

export default function AboutUsPage() {
  return (
    <SmoothScroll>
      <AboutContent />
    </SmoothScroll>
  );
}
