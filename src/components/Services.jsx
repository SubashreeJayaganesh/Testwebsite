"use client";
import {
  BoltIcon,
} from "@heroicons/react/24/outline";
import PageHeading from "./miniComponents/PageHeading.jsx";
import CheckedBG from "./miniComponents/CheckedBG";
import { services } from "../content/Services";

export default function Services() {
  return (
    <div className="bg-transparent dark:bg-transparent py-24 px-4 sm:px-6 lg:px-8">
      <CheckedBG />
      {/* Container for header + cards */}
      <div className="max-w-7xl mx-auto">
        {/* Header just above first row of cards */}
        <div className="mb-15 mx-5">
          <PageHeading title="Our Services" mainTitle="What We Offer" />
        </div>

        {/* Flex container with wrapping */}
        <div className="flex flex-wrap justify-center gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="w-72 block relative overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 hover:shadow-lg transition-shadow"
            >
              {/* Icon */}
              <div className="flex justify-center">{service.icon}</div>

              {/* Title & Description */}
              <div className="mt-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {service.description}
                </p>

                {/* Highlights */}
                <ul className="mt-4 space-y-2 text-sm text-gray-500 dark:text-gray-400">
                  {service.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-center gap-x-2">
                      <BoltIcon className="h-4 w-4 text-indigo-400 flex-none" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
