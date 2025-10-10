import FAQ from "../components/FAQ";
import BlogSectionHomePage from "../components/BlogSectionHomePage";
import ClientsSection from "../components/ClientsSection";
import HeroSection from "../components/HeroSection";
import Testimonials from "../components/Testimonials";

//content
import { heading } from "../content/HeroSection.js";
import { industrySection } from "../content/ClientsSection.js";
import { posts } from "../content/BlogSectionHomePage";
import { Question } from "../content/FAQ";
import { testimonials } from "../content/Testimonials";

export default function Home() {
  return (
    <div>
      <HeroSection content={heading} />
      <ClientsSection industrySection={industrySection} />
      <BlogSectionHomePage posts={posts} />
      <Testimonials testimonials={testimonials} />
      <FAQ Question={Question} />
    </div>
  );
}
