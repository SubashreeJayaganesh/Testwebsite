import {
  CheckCircleIcon,
  InformationCircleIcon,
} from "@heroicons/react/20/solid";
import CheckedBG from "./miniComponents/CheckedBG";

const founderContent = {
  subtitle: "What our",
  title: "Founder Says",
  description: `“Work Less, Grow More” isn’t a slogan. It’s a wake-up call.

I’ve spent years watching capable businesses exhaust themselves out of growth. Not because they lacked ideas. Not because they lacked talent. But because they lacked systems.

Most businesses grow fast when they start. Then something happens — things get messy, manual, and unmanageable. The team hustles harder, the founder works longer hours, and everyone keeps saying, “We’ll fix this once things settle down.” But they never do.

You don’t lose growth overnight — you lose it one email, one manual entry, one error at a time.

That’s when businesses hit their ceiling.

At KSD Advisory, we don’t sell you AI. We design systems that make AI finally make sense. Because AI isn’t about adding shiny chatbots — it’s about freeing you from all the work you shouldn’t have to do in the first place.

We study your business like it’s our own. We design personalized workflows that literally run themselves, so you can stop being the “Chief Everything Officer” and finally be the CEO again.

The truth is, most businesses can grow five times faster without hiring a single new person, if they just stop wasting time on things machines can already do better.

Automation isn’t the future. It’s what will decide who makes it there.

So here’s my offer: Stop doing everything manually. Stop adjusting your growth around your limits. Let’s build the invisible system that keeps things running even when you’re asleep.

Because when systems take over the busy work, humans finally get back to doing the real work — the kind that builds tomorrow.`,
  signature: `- Saurav Chhawchharia
Founder, KSD Advisory`
};

export default function FoundersTalk() {
  return (
    <div className="relative px-6 py-32 lg:px-8 overflow-hidden bg-transparent dark:bg-transparent">
      <CheckedBG />
      <div className="relative mx-auto max-w-6xl text-gray-700 dark:text-gray-300 z-10">
        <p className="text-base font-semibold text-indigo-600 dark:text-indigo-400">
          {founderContent.subtitle}
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          {founderContent.title}
        </h1>
        <p className="mt-6 text-xl leading-8">
          {founderContent.description}
        </p>
        <div className="mt-10 text-gray-600 dark:text-gray-400">
          <p>{founderContent.signature}</p>
        </div>
      </div>
    </div>
  );
}
