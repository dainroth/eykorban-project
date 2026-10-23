import type { Metadata } from "next";
import WheelSpinner from "@/components/spinner/WheelSpinner";

export const metadata: Metadata = {
  title: "Wheel Spinner",
};

export default function WheelSpinnerPage() {
  return <WheelSpinner />;
}
