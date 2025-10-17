import { CheckCircleIcon, InformationCircleIcon } from "@heroicons/react/20/solid";
import { privacyContent } from "../content/PrivacyContent";
import CheckedBG from "./miniComponents/CheckedBG";

export default function PrivacyPolicyPage() {
  return (
    <div className="relative isolate overflow-hidden bg-white px-6 py-32 lg:px-8 dark:bg-gray-900">
      {/* Background */}
      <CheckedBG />

      {/* Content */}
      <div className="mx-auto max-w-4xl text-base/7 text-gray-700 dark:text-gray-300">
        <p className="text-base/7 font-semibold text-indigo-600 dark:text-indigo-400">
          {privacyContent.smallTitle}
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
          {privacyContent.mainTitle}
        </h1>
        <p className="mt-6 text-xl/8">{privacyContent.intro}</p>

        <div className="mt-10 max-w-5xl text-gray-600 dark:text-gray-400">
          {privacyContent.sections.map((section, idx) => (
            <div key={idx} className="mt-10">
              <h2 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
                {section.heading}
              </h2>
              {section.content && <p className="mt-6">{section.content}</p>}
              {section.points && (
                <ul role="list" className="mt-6 max-w-4xl space-y-4 text-gray-600 dark:text-gray-400">
                  {section.points.map((point, index) => (
                    <li key={index} className="flex gap-x-3">
                      <CheckCircleIcon
                        aria-hidden="true"
                        className="mt-1 h-5 w-5 flex-none text-indigo-600 dark:text-indigo-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <figure className="mt-16">
          <figcaption className="mt-4 flex gap-x-2 text-sm/6 text-gray-500 dark:text-gray-400">
            <InformationCircleIcon
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 flex-none text-gray-300 dark:text-gray-600"
            />
            Protecting your data is our top priority.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
