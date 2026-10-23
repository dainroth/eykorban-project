import SmoothScroll from "@/components/providers/SmoothScroll";
import Hero from "@/components/home/Hero";
import SpinnerSelection from "@/components/spinner/SpinnerSelection";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="bg-cream selection:bg-sun/60">
        <Hero />
        <SpinnerSelection />
      </div>
    </SmoothScroll>
  );
}
