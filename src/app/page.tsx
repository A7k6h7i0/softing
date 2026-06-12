import { Preloader } from "@/components/layout/Preloader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Partners } from "@/components/sections/Partners";
import { Features } from "@/components/sections/Features";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Screenshots } from "@/components/sections/Screenshots";
import { VideoSection } from "@/components/sections/VideoSection";
import { Pricing } from "@/components/sections/Pricing";
import { Counters } from "@/components/sections/Counters";
import { Testimonials } from "@/components/sections/Testimonials";
import { Team } from "@/components/sections/Team";
import { Blog } from "@/components/sections/Blog";
import { Download } from "@/components/sections/Download";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <main className="w-full">
        <Hero />
        <Partners />
        <Features />
        <About />
        <Services />
        <Screenshots />
        <VideoSection />
        <Pricing />
        <Counters />
        <Testimonials />
        <Team />
        <Blog />
        <Download />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
