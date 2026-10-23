import SmoothScroll from "@/components/providers/SmoothScroll";
import Hero from "@/components/home/Hero";
import SpinnerSelection from "@/components/spinner/SpinnerSelection";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="bg-[#f7f6f3] min-h-[200vh] text-white selection:bg-blue-500/30">
        <Hero />
        <SpinnerSelection />
      </div>
    </SmoothScroll>
  );
}
