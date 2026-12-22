import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { Work } from "@/components/site/Work";
import { Toolbox } from "@/components/site/Toolbox";
import { About } from "@/components/site/About";
import { Achievements } from "@/components/site/Achievements";
import { Contact } from "@/components/site/Contact";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <div className="h-24 sm:h-32" />
      <Work />
      <Toolbox />
      <About />
      <Achievements />
      <Contact />
    </main>
  );
}
