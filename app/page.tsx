import { ModeFooter, VisitTracker } from "@/components/experience/ModeShell";
import BootSequence from "@/components/home/BootSequence";
import CareerSelector from "@/components/home/CareerSelector";
import Hero from "@/components/home/Hero";

export default function Home() {
  return (
    <>
      <BootSequence />
      <VisitTracker section="home" />
      <main id="main">
        <Hero />
        <CareerSelector />
      </main>
      <ModeFooter />
    </>
  );
}
