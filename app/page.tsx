import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-neo-black text-foreground selection:bg-banana selection:text-neo-black overflow-x-hidden">
      <div className="noise-overlay" />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
      
      {/* Simple Footer */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-white/5 bg-neo-black/80 backdrop-blur-sm">
        <p>© {new Date().getFullYear()} Mrinal Sharma. Built with <span className="text-banana">Neo Banana</span> & Next.js 16.</p>
      </footer>
    </main>
  );
}
