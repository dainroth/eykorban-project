import type { Metadata } from "next";
import SlotMachine from "@/components/spinner/SlotMachine";

export const metadata: Metadata = {
  title: "Slot Machine",
};

export default function SlotMachinePage() {
  return <SlotMachine />;
}
