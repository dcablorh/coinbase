import React from "react";
import Hero from "../components/Hero";
import MarketStats from "../components/MarketStats";
import Features from "../components/Features";
import Basics from "../components/Basics";
import CTA from "../components/CTA";

function Home() {
  return (
    <main className="overflow-hidden pt-20">
      <div className="animate-fade-in">
        <Hero />
      </div>
      <div className="animate-fade-in [animation-delay:200ms]">
        <MarketStats />
      </div>
      <div className="animate-fade-in [animation-delay:400ms]">
        <Features />
      </div>
      <div className="animate-fade-in [animation-delay:600ms]">
        <Basics />
      </div>
      <div className="animate-fade-in [animation-delay:800ms]">
        <CTA />
      </div>
    </main>
  );
}

export default Home;
