import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoItsFor from "@/components/WhoItsFor";
import Outcomes from "@/components/Outcomes";
import AboutMentor from "@/components/AboutMentor";
import HowItWorks from "@/components/HowItWorks";
import SuccessStories from "@/components/SuccessStories";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="top" className="bg-paper">
      <Navbar />
      <Hero />
      <WhoItsFor />
      <Outcomes />
      <AboutMentor />
      <HowItWorks />
      <SuccessStories />
      <FinalCTA />
      <Footer />
    </main>
  );
}
