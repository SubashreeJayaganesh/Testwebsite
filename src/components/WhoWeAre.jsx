"use client";

import { CheckCircleIcon } from "@heroicons/react/20/solid";
import CheckedBG from "./miniComponents/CheckedBG";
import { whoWeAreContent } from "../content/WhoWeAre"

export default function WhoWeArePage() {
  return (
    <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
      {/* Background */}
        <CheckedBG />

      {/* Content */}
      <div className="mx-auto max-w-7xl text-gray-300">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Who We Are
        </h1>
        <p className="mt-6 text-xl/8">{whoWeAreContent.intro}</p>

        <div className="mt-10 space-y-6">
          <p>
            <strong className="text-white">Purpose:</strong>{" "}
            {whoWeAreContent.purpose}
          </p>
          <p>
            <strong className="text-white">Mission:</strong>{" "}
            {whoWeAreContent.mission}
          </p>
        </div>

        <div className="mt-10">
          <p className="text-white font-semibold">Our Aspiration</p>
          <p className="mt-2">{whoWeAreContent.aspiration}</p>
        </div>

        <div className="mt-10">
          <p className="text-white font-semibold">What We Believe</p>
          <ul role="list" className="mt-4 space-y-3">
            {whoWeAreContent.beliefs.map((belief, idx) => (
              <li key={idx} className="flex gap-x-3">
                <CheckCircleIcon
                  className="mt-1 h-5 w-5 flex-none text-indigo-400"
                  aria-hidden="true"
                />
                <span>{belief}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <p className="text-white font-semibold">Why Choose KSD Advisory?</p>
          <ul role="list" className="mt-4 space-y-4">
            {whoWeAreContent.whyChoose.map((reason, idx) => (
              <li key={idx} className="flex gap-x-3">
                <CheckCircleIcon
                  className="mt-1 h-5 w-5 flex-none text-indigo-400"
                  aria-hidden="true"
                />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
