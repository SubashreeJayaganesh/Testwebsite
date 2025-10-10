

export default function Services({ servicesContent }) {
  return (
    <div className="bg-white py-24 sm:py-32 dark:bg-gray-900">
      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
        <h2 className="text-base font-semibold text-indigo-600 dark:text-indigo-400">
          {servicesContent.title}
        </h2>

        <p className="mt-2 max-w-lg text-4xl font-semibold tracking-tight sm:text-5xl text-gray-900 dark:text-white">
          {servicesContent.subtitle}
        </p>

        <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-xl">
          {servicesContent.description}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">
          {servicesContent.services.map((service) => (
            <div key={service.id} className={`relative ${service.grid}`}>
              <div className="absolute inset-0 rounded-lg bg-white dark:bg-gray-800" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-80 object-cover dark:hidden"
                />
                <img
                  src={service.darkImage}
                  alt={service.title}
                  className="h-80 object-cover hidden dark:block"
                />
                <div className="p-10 pt-4">
                  <h3 className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-lg font-medium text-gray-900 dark:text-white">
                    {service.subtitle}
                  </p>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {service.description}
                  </p>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-lg shadow-sm outline outline-black/5 dark:outline-white/15" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
