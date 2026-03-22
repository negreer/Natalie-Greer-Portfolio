import { About } from "@/app/sections/About";
import { Contact } from "@/app/sections/Contact";
import { Hero } from "@/app/sections/Hero";
import { Projects } from "@/app/sections/Projects";
import { Skills } from "@/app/sections/Skills";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}
