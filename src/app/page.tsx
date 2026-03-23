import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="w-full bg-background relative">
      <ScrollyCanvas />
      <About />
      <Projects />
    </main>
  );
}
