import type { Metadata } from "next";
import SpinnerSelection from "@/components/spinner/SpinnerSelection";

export const metadata: Metadata = {
  title: "Pick Your Style",
};

export default function SpinnerPage() {
  return <SpinnerSelection />;
}
