import { Description } from "@headlessui/react";
import About from "../../components/About";

import React from "react";

const aboutUS ={
    motto : "Work less, grow more",
    paraOne : "At KSD Advisory, we help businesses scale smarter with hyper-personalized workflows built using automation and AI. Our mission is simple: eliminate the repetitive, manual work that slows you down, so your team can focus on what truly matters — growth, creativity, and innovation.",
    paraSec : "We’re not just another consulting firm. We are simple and we make your workflow simpler. We dive deep into the way your business runs, uncover bottlenecks, and design custom workflows that adapt to your unique processes. ",
    paraThird :"From AI-driven task automation to data integration and intelligent reporting systems, we ensure your business operates with less effort and more impact.",
    paraFourth : "Our approach combines business consulting, process design, and advanced AI solutions to help you reduce chaos, boost efficiency, and scale sustainably — without adding more people or complexity."
}

const coreValue =[
  {
    name : "Dedication",
    description :"Every business we work with is unique. That’s why we are dedicated to deeply understanding each client’s processes, crafting solutions that go beyond surface-level fixes to address root inefficiencies.",
  },
  {
    name : "Punctuality",
    description : "Speed matters in business. Our automated workflows and disciplined approach ensure clients experience reduced turnaround times, enabling them to move fast in competitive markets."
  },
  {
    name : " Creativity",
    description : "Workflow automation needs more than plug-and-play tech. We approach every project with a creative, problem-solving mindset—designing systems that adapt to specific needs and push for smarter, more efficient, and sometimes even unconventional, ways to work."
  },
  {
    name :" Honesty ",
    description :"We consult and build as trusted partners, operating with complete transparency at every step. Clients receive straightforward feedback and clear reporting—honest communication is embedded in all our work, so every solution is built on a foundation of trust."
  },
  {
    name:" Reliability ",
    description :"Businesses run on consistency. Our solutions are practical, robust, and designed for real-world conditions—ensuring smooth daily operations and success even as client needs evolve. When a system is delivered by KSD Advisory, clients know it will just work."
  },
  {
    name : "Righteousness",
    description:"We stand for what’s right—for clients, their teams, and their data. Whether it’s data protection, compliance, or process design, we act with unwavering integrity, making decisions that safeguard business interests and reputations for the long term."
  }

]
const page = () => {
  return (
    <div>
      <About  aboutUS={aboutUS} coreValue={coreValue}/>
    </div>
  );
};

export default page;
