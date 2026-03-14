import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Cases from "@/components/sections/Cases";
import ShatterTransition from "@/components/sections/ShatterTransition";
import Tariffs from "@/components/sections/Tariffs";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Hero />
      <Services />
      <Cases />

      {/* 
        ShatterTransition wraps everything that goes below Cases. 
        It naturally starts with a black overlay that explodes downwards as soon as it enters viewport, 
        revealing the light theme and black text beneath. 
      */}
      <ShatterTransition>
        <div className="bg-white text-black min-h-screen pb-20">
          <Tariffs />
          <FAQ />
          <Contact />
        </div>
      </ShatterTransition>
    </main>
  );
}
