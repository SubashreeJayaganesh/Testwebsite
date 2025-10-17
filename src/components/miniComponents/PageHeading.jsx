import React from "react";

const PageHeading = ({title , mainTitle}) => {
  return (
    <div className="sm:col-span-2 lg:col-span-3 mb-6 mt-10">
      <p className="text-base/7 font-semibold text-indigo-600 dark:text-indigo-400">
        {title}
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
        {mainTitle}
      </h1>
    </div>
  );
};

export default PageHeading;
