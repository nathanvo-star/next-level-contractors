import { Hero } from "@/components/layout/Hero";
import { About } from "@/components/layout/About";
import { Services } from "@/components/layout/Services";
import { Portfolio } from "@/components/layout/Portfolio";
import { Testimonials } from "@/components/layout/Testimonials";
import { Contact } from "@/components/layout/Contact";
import { Preloader } from "@/components/branding/Preloader";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-deep-black">
      <Preloader />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
    </main>
  );
}
