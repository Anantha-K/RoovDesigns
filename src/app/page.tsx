import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PageMotion from "@/components/PageMotion";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-page w-full flex flex-col">
      <Hero />
      
      <About />

      <Services />

      <Portfolio />

      <Contact />

      <Footer />

      <PageMotion />
    </main>
  );
}
