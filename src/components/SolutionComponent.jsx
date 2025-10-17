"use client";

import PageHeader from "../components/miniComponents/PageHeading";
import { solutionsContent } from "../content/SolutionsContent";

export default function SolutionsPage() {
  return (
    <>
      {/* Solutions Section */}
      <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 sm:py-32 lg:overflow-visible lg:px-0">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <svg
            aria-hidden="true"
            className="absolute top-0 left-[max(50%,25rem)] h-[64rem] w-[128rem] -translate-x-1/2 mask-[radial-gradient(64rem_64rem_at_top,white,transparent)] stroke-gray-800"
          >
            <defs>
              <pattern
                id="pattern-bg"
                width="200"
                height="200"
                x="50%"
                y="-1"
                patternUnits="userSpaceOnUse"
              >
                <path d="M100 200V.5M.5 .5H200" fill="none" />
              </pattern>
            </defs>
            <svg x="50%" y="-1" className="overflow-visible fill-gray-800/50">
              <path
                d="M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z M499.5 400h201v201h-201Z M-300.5 600h201v201h-201Z"
                strokeWidth="0"
              />
            </svg>
            <rect
              width="100%"
              height="100%"
              fill="url(#pattern-bg)"
              strokeWidth="0"
            />
          </svg>
        </div>

        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
          {/* Left Top */}
          <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
            <div className="lg:pr-4">
              <div className="lg:max-w-lg">
                <p className="text-base/7 font-semibold text-indigo-400">
                  {solutionsContent.smallTitle}
                </p>
                <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  {solutionsContent.bigHeading}
                </h1>
                <p className="mt-6 text-xl/8 text-gray-300">
                  {solutionsContent.intro}
                </p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="-mt-12 -ml-12 p-12 lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:overflow-hidden">
            <img
              src="https://tailwindcss.com/plus-assets/img/component-images/dark-project-app-screenshot.png"
              alt="Solutions Screenshot"
              className="w-[48rem] max-w-none rounded-xl bg-gray-800 shadow-xl ring-1 ring-white/10 sm:w-[228]"
            />
          </div>

          {/* Left Bottom */}
          <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
            <div className="lg:pr-4">
              <div className="max-w-xl text-base/7 text-gray-400 lg:max-w-lg">
                <p className="mt-6">Our Core Solutions Include:</p>
                <ul role="list" className="mt-4 space-y-6">
                  {solutionsContent.coreSolutions.map((item, index) => (
                    <li key={index} className="flex gap-x-3">
                      <svg
                        className="mt-1 h-5 w-5 flex-none text-indigo-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          d="M5.5 17a4.5 4.5 0 0 1-1.44-8.765 4.5 4.5 0 0 1 8.302-3.046 3.5 3.5 0 0 1 4.504 4.272A4 4 0 0 1 15 17H5.5Zm3.75-2.75a.75.75 0 0 0 1.5 0V9.66l1.95 2.1a.75.75 0 1 0 1.1-1.02l-3.25-3.5a.75.75 0 0 0-1.1 0l-3.25 3.5a.75.75 0 1 0 1.1 1.02l1.95-2.1v4.59Z"
                          clipRule="evenodd"
                          fillRule="evenodd"
                        />
                      </svg>
                      <span>
                        <strong className="font-semibold text-white">
                          {item.title}:
                        </strong>{" "}
                        {item.description}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 font-semibold text-white">
                  Benefits You Gain:
                </p>
                <ul className="mt-4 space-y-2 list-disc list-inside">
                  {solutionsContent.benefits.map((benefit, idx) => (
                    <li key={idx}>{benefit}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
