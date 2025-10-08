import FAQ from "../components/FAQ";
import Blog from "../components/Blog";
import ClientsSection from "../components/ClientsSection";
import HeroSection from "../components/HeroSection";
import Testimonials from "../components/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ClientsSection />
      <Blog />
      <Testimonials />
      <FAQ />
    </div>
  );
}
