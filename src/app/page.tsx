import { Providers } from "@/components/providers";
import { Achievements, Skills } from "@/components/achievements";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";

export default function Home() {
  return (
    <Providers>
      <Nav />
      <main id="main">
        <Hero />
        <Journey />
        <Projects />
        <Achievements />
        <Skills />
      </main>
      <Contact />
    </Providers>
  );
}
