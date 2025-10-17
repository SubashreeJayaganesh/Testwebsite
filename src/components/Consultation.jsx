"use client";

import { useState } from "react";
import PageHeading from "../components/miniComponents/PageHeading";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import CheckedBG from "./miniComponents/CheckedBG";

export default function Consultation() {
  const [consultationType, setConsultationType] = useState("");

  const consultationOptions = [
    "Workflow Automation",
    "System Setup",
    "SaaS Integration",
    "Custom Automation",
  ];

  return (
    <div className="min-h-screen flex flex-col items-center bg-transparent relative dark:bg-transparent px-4 sm:px-6 lg:px-8 pb-12">
     <CheckedBG />

      <div className="w-full max-w-4xl mt-12">
        {/* Page Heading */}
        <PageHeading
          title="We are all ears"
          mainTitle="Schedule your consultation"
          className="mb-6"
        />

        {/* Form Container */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-white/20 p-8 shadow-sm">
          <form className="space-y-12">
            {/* Personal / Contact Information */}
            <div className="border-b border-gray-900/10 pb-12 dark:border-white/10">
              <h2 className="text-base/7 font-semibold text-gray-900 dark:text-white">
                Personal Information
              </h2>
              <p className="mt-1 text-sm/6 text-gray-600 dark:text-gray-400">
                We'll use this to contact you regarding your consultation.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                {/* Full Name */}
                <div className="sm:col-span-3">
                  <label
                    htmlFor="full-name"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Full Name
                  </label>
                  <input
                    id="full-name"
                    name="full-name"
                    type="text"
                    placeholder="Jane Doe"
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>

                {/* Email */}
                <div className="sm:col-span-3">
                  <label
                    htmlFor="email"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>

                {/* Phone Number */}
                <div className="sm:col-span-3">
                  <label
                    htmlFor="phone"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    placeholder="+91 111-111-1111"
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>

                {/* Company Name */}
                <div className="sm:col-span-3">
                  <label
                    htmlFor="company"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Company Name
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Acme Inc."
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>

                {/* Job Title */}
                {/* <div className="sm:col-span-3">
                  <label
                    htmlFor="role"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Job Title / Role
                  </label>
                  <input
                    id="role"
                    name="role"
                    type="text"
                    placeholder="Operations Manager"
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div> */}
              </div>
            </div>

            {/* Consultation Details */}
            <div className="border-b border-gray-900/10 pb-12 dark:border-white/10">
              <h2 className="text-base/7 font-semibold text-gray-900 dark:text-white">
                Consultation Details
              </h2>
              <p className="mt-1 text-sm/6 text-gray-600 dark:text-gray-400">
                Tell us what kind of consultation you need.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                {/* Type of Consultation */}
                <div className="sm:col-span-3">
                  <label
                    htmlFor="consultation-type"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white mb-1"
                  >
                    Type of Consultation
                  </label>
                  <Menu as="div" className="relative w-full">
                    <MenuButton className="inline-flex w-full justify-between rounded-md border border-gray-300 bg-white px-3 py-1.5 text-left text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white">
                      {consultationType || "Select consultation type"}
                      <ChevronDownIcon
                        className="ml-2 h-5 w-5 text-gray-400"
                        aria-hidden="true"
                      />
                    </MenuButton>

                    <MenuItems className="absolute z-10 mt-2 w-full rounded-md bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-white/10">
                      {consultationOptions.map((option) => (
                        <MenuItem key={option}>
                          {({ active }) => (
                            <button
                              onClick={() => setConsultationType(option)}
                              className={`${
                                active ? "bg-gray-100 dark:bg-white/5" : ""
                              } block w-full px-4 py-2 text-left text-gray-900 dark:text-white text-sm`}
                            >
                              {option}
                            </button>
                          )}
                        </MenuItem>
                      ))}
                    </MenuItems>
                  </Menu>
                </div>

                {/* Preferred Date & Time */}
                <div className="sm:col-span-3">
                  <label
                    htmlFor="preferred-datetime"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Preferred Date & Time
                  </label>
                  <input
                    id="preferred-datetime"
                    name="preferred-datetime"
                    type="datetime-local"
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>

                {/* Time Zone */}
                <div className="sm:col-span-3">
                  <label
                    htmlFor="timezone"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Time Zone
                  </label>
                  <input
                    id="timezone"
                    name="timezone"
                    type="text"
                    placeholder="GMT+5:30 / IST"
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>

                {/* Current Pain Points */}
                <div className="col-span-full">
                  <label
                    htmlFor="pain-points"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Current Pain Points
                  </label>
                  <textarea
                    id="pain-points"
                    name="pain-points"
                    rows={3}
                    placeholder="Which tasks are time-consuming or repetitive?"
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>

                {/* Number of Employees */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="team-size"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Number of Employees
                  </label>
                  <input
                    id="team-size"
                    name="team-size"
                    type="number"
                    placeholder="10"
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>

                {/* Existing Tools */}
                <div className="col-span-full">
                  <label
                    htmlFor="tools"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Existing Tools / Software
                  </label>
                  <textarea
                    id="tools"
                    name="tools"
                    rows={2}
                    placeholder="E.g., Slack, Zapier, Hubspot..."
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>

                {/* Additional Comments */}
                <div className="col-span-full">
                  <label
                    htmlFor="comments"
                    className="block text-sm/6 font-medium text-gray-900 dark:text-white"
                  >
                    Additional Comments
                  </label>
                  <textarea
                    id="comments"
                    name="comments"
                    rows={2}
                    placeholder="Any additional information you’d like to share"
                    className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-0 sm:text-sm/6 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-gray-500"
                  />
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="mt-6 flex items-center justify-end gap-x-6">
              <button
                type="button"
                className="text-sm/6 font-semibold text-gray-900 dark:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:shadow-none dark:focus-visible:outline-indigo-500"
              >
                Schedule
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
