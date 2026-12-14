import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import FilterBar from "@/components/FilterBar";
import { FilterProvider } from "@/components/FilterContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Page() {
  return (
    <FilterProvider>
      <Header />
      <main className="wrap" id="top">
        <Hero />
        <FilterBar />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        <footer>
          Lagos State University, Ojo (2017–2021). Certificates: Software Developer (Digital Skillup Africa Incubator,
          2025), Cyber Security Fundamentals (Utiva, 2023), Data Analysis (Coursera, 2023).
        </footer>
      </main>
      <Motion />
    </FilterProvider>
  );
}
