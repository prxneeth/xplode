import { Cursor } from "@/components/Cursor";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { HeroSequence } from "@/components/HeroSequence";
import { Navbar } from "@/components/Navbar";
import { ScrollMeter } from "@/components/ScrollMeter";
import { Cta } from "@/components/sections/Cta";
import { Industries } from "@/components/sections/Industries";
import { Insights } from "@/components/sections/Insights";
import { Intro } from "@/components/sections/Intro";
import { Marquee } from "@/components/sections/Marquee";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Why } from "@/components/sections/Why";
import { Work } from "@/components/sections/Work";

// Home page, in the blueprint's section order (3.1 – 3.11).
export default function Home() {
  return (
    <>
      <Navbar />
      <ScrollMeter />
      {/* clip (not hidden) stops sideways scroll without breaking position: sticky */}
      <main className="overflow-x-clip">
        <HeroSequence />
        <Marquee />
        <Intro />
        <Services />
        <Work />
        <Stats />
        <Why />
        <Process />
        <Industries />
        <Testimonials />
        <Insights />
        <Cta />
      </main>
      <Footer />
      <FloatingActions />
      <Cursor />
    </>
  );
}
