import Image from "next/image";
import Hero from "@/app/compnent/Hero"
import { BgText } from "./compnent/BgText";
import {GoogleGeminiEffectDemo} from "@/app/compnent/Gemini"
import {MacbookScrollDemo} from "@/app/compnent/Fey"
import { StickyScrollRevealDemo } from "./compnent/StickyScrollRevealDemo";
import { InfiniteMovingCardsDemo } from "./compnent/InfiniteMovingCardsDemo";
import { HeroScrollDemo } from "./compnent/HeroScrollDemo";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { HeroParallaxDemo } from "./compnent/HeroParallaxDemo";
import { WavyBackgroundDemo } from "./compnent/WavyBackgroundDemo";


export default function Home() {
  return (
    <>
    <main className="min-h-screen 'bg-black/[0.96]' antialiased bg-grid-white/[0.02]
                 items-center justify-center ">

      <Hero/>
      <BgText/>
      
      <StickyScrollRevealDemo/>
      <InfiniteMovingCardsDemo/>
      <GoogleGeminiEffectDemo/>
      <HeroScrollDemo/>
      <HeroParallaxDemo/>
      <WavyBackgroundDemo/>
      {/* <MacbookScrollDemo/> */}
    </main>
    </>
  );
}
