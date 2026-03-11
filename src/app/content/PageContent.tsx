"use client";

import SmoothScroll from "@/src/components/SmoothScroll";
import Header from "./Header";
import Hero from "./Hero";
import Footer from "../footer/page";
import SpinnerPage from "../spinner/page";

export default function PageContent() {
  return (
    <SmoothScroll>
      <div className="bg-[#f7f6f3] min-h-[200vh] text-white selection:bg-blue-500/30">
        <Header />
        <Hero />
        <SpinnerPage />
        <Footer />
      </div>
    </SmoothScroll>
  );
}
