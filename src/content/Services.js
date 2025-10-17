import {
  Cog6ToothIcon,
  BoltIcon,
  CubeIcon,
  ClipboardDocumentCheckIcon,
} from "@heroicons/react/24/outline";

export const services = [
  {
    id: 1,
    title: "Workflow Automation",
    description:
      "We automate repetitive tasks so your team can focus on high-value work.",
    highlights: ["Save time and reduce manual errors", "Boost team efficiency"],
    icon: <BoltIcon className="h-12 w-12 text-indigo-500" />,
  },
  {
    id: 2,
    title: "Ready-to-Deploy Systems",
    description:
      "Pre-built, customizable solutions tailored to your use cases.",
    highlights: [
      "No development delays",
      "Plug-and-play simplicity",
      "Proven frameworks from real-world use",
    ],
    icon: <CubeIcon className="h-12 w-12 text-indigo-500" />,
  },
  {
    id: 3,
    title: "SaaS",
    description:
      "Lightweight SaaS tools like chatbots, browser extensions, spreadsheet add-ins, custom formulas, etc.",
    highlights: [
      "Purpose-built for efficiency",
      "Easy to install and use",
      "Solves very specific pain points",
    ],
    icon: <Cog6ToothIcon className="h-12 w-12 text-indigo-500" />,
  },
  {
    id: 4,
    title: "SOPs, Checklists, and Templates",
    description: "Done-for-you operational documents for smoother execution.",
    highlights: [
      "Zero guesswork",
      "Consistency across teams",
      "Fast training and handovers",
    ],
    icon: <ClipboardDocumentCheckIcon className="h-12 w-12 text-indigo-500" />,
  },
];
