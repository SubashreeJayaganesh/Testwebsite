import React from "react";

const Button = ({ content }) => {
  return (
    <div className="mt-10 flex items-center justify-center gap-x-6">
      <div
        className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
      >
        {content}
      </div>
    </div>
  );
};

export default Button;
