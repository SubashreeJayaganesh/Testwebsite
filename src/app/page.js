import FAQ from "../components/FAQ";
import Blog from "../components/Blog";
import ClientsSection from "../components/ClientsSection";
import HeroSection from "../components/HeroSection";
import Testimonials from "../components/Testimonials";
import Image from "next/image";

const heading={
   firstHeading : "Trusted by growing startups   ",
   secondHeading : "Work less, grow more We are your mate to Task automate ",
   thirdHeading : "At KSD Advisory, we build hyper-personalized workflows using automation and AI—eliminating manual tasks so your team can focus on what truly matters",
   fourthHeading : "Schedule a Free Consultation",
   fifthHeading :"See How It Works "
}

const Question =[
  {
    question :"What exactly does KSD Advisory do?",
    answer : "We design and build hyper-personalized workflows using automation and AI to simplify business operations, eliminate repetitive tasks, and help teams focus on what truly matters.",
  },
  {
    question: "How is your approach different from traditional consulting firms?",
    answer: "Unlike traditional consultants who deliver static reports or generic strategies, we create practical, easy-to-use, and secure systems that seamlessly integrate into your day-to-day operations—designed specifically for your business.",
  },
  {
    question: "Do I need to be tech-savvy to work with KSD Advisory?",
    answer: "Not at all. We handle the technical side for you. Our job is to design solutions that match your team’s existing workflow—without overwhelming you with complexity.",
  },
  {
    question: " What kind of businesses do you typically work with?",
    answer: "We work with growth-minded small to mid-sized businesses across industries that are ready to scale but are held back by manual, repetitive processes. If you're wasting time on tasks that could be automated, we can help.",
  },
  {
    question: "What’s your process for building automated systems?",
    answer: "It starts with understanding how your business works. We then map out your operations, identify bottlenecks, and design custom workflows using AI and automation—tailored to your specific needs.",
  },
  {
    question: " How do your solutions help my business grow?",
    answer: "Our systems save you time, reduce operational costs, and improve team productivity. By automating the busywork, you can scale faster without hiring more people or adding unnecessary complexity.",
  }

]

const industrySection ={
  title: " Industry we serve",
  agencies :"Agencies (Marketing, Creative, Digital)",
  finance :"Finance & Accounting Firms",
  startups : "Startups & SaaS Companies",
  education : "Education & Online Training",
  healthCare : "Healthcare & Wellness",
  eCommerce :"E-commerce & Retail"
}

export default function Home() {
  return (
    <div>
      <HeroSection content={heading} />
      <ClientsSection industrySection={industrySection}/>
      <Blog />
      <Testimonials />
      <FAQ Question={Question}/>
    </div>
  );
}
