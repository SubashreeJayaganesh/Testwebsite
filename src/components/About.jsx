import CheckedBG from "./miniComponents/CheckedBG";

const stats = [
  { label: "Founded", value: "2021" },
  { label: "Employees", value: "37" },
  { label: "Countries", value: "12" },
  { label: "Raised", value: "$25M" },
];

export default function About({ aboutUS, coreValue }) {
  return (
    <>
      <div className="bg-transparent dark:bg-transparent relative">
        <CheckedBG />
        <div className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
              <p className="text-base/7 font-semibold text-indigo-600 dark:text-indigo-400">
                {aboutUS.motto}
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl dark:text-white">
                {aboutUS.title}
              </h1>
              <div className="mt-10 grid max-w-xl grid-cols-1 gap-8 text-xl text-gray-600 lg:max-w-none lg:grid-cols-2 dark:text-gray-300">
                <div>
                  <p>{aboutUS.paraOne}</p>
                  <p className="mt-8">{aboutUS.paraSec}</p>
                </div>
                <div>
                  <p>{aboutUS.paraThird}</p>
                  <p className="mt-8">{aboutUS.paraFourth}</p>
                </div>
              </div>
              <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 sm:grid-cols-2 sm:gap-y-16 lg:mt-28 lg:grid-cols-4">
                {stats.map((stat, statIdx) => (
                  <div
                    key={statIdx}
                    className="flex flex-col-reverse gap-y-3 border-l border-gray-200 pl-6 dark:border-white/20"
                  >
                    <dt className="text-base/7 text-gray-600 dark:text-gray-300">
                      {stat.label}
                    </dt>
                    <dd className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-transparent py-24 sm:py-32 dark:bg-transparent">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h1 className="mb-10 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl dark:text-white">
              Core Value
            </h1>
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 overflow-hidden lg:mx-0 lg:max-w-none lg:grid-cols-6">
              {coreValue.map((item) => (
                <div key={item.name}>
                  <time
                    dateTime={item.dateTime}
                    className="flex items-center text-lg font-semibold text-indigo-600 dark:text-indigo-400"
                  >
                    <svg
                      viewBox="0 0 4 4"
                      aria-hidden="true"
                      className="mr-4 size-1 flex-none"
                    >
                      <circle r={2} cx={2} cy={2} fill="currentColor" />
                    </svg>
                    {item.date}
                    <div
                      aria-hidden="true"
                      className="absolute -ml-2 h-px w-screen -translate-x-full bg-gray-900/10 sm:-ml-4 lg:static lg:-mr-6 lg:ml-8 lg:w-auto lg:flex-auto lg:translate-x-0 dark:bg-white/15"
                    />
                  </time>
                  <p className="mt-6 text-lg/8 font-semibold tracking-tight text-gray-900 dark:text-white">
                    {item.name}
                  </p>
                  <p className="mt-1 text-md text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
