"use client";

import React, { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/aboutus" },
  { name: "Services", href: "/services" },
  { name: "Contact Us", href: "/contactus" },
  { name: "Pricings", href: "/pricings" },
];

const extras = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Careers", href: "/careers" },
  { name: "Follow Us", href: "/follow-us" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
      <header className="absolute inset-x-0 top-0 z-50">
        <nav
          aria-label="Global"
          className="flex items-center justify-between p-6 lg:px-8 bg-transparent"
        >
          {/* Left: Logo */}
          <div className="flex flex-1">
            <a href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              {/* <img
                alt="Logo"
                src="../public/KSD.jpg"
                className="h-8 w-auto dark:hidden"
              /> */}
              <img
                alt="Logo"
                src="KSD.jpg"
                className="h-8 w-auto not-dark:hidden"
              />
            </a>
          </div>

          {/* Center: Navigation (Desktop Only) */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-center lg:gap-x-10">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold text-gray-900 dark:text-white hover:text-indigo-600"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right: Hamburger Icon (Always visible) */}
          <div className="flex justify-end lg:flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="w-6 h-6" />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen}>
          <div className="fixed inset-0 z-40 bg-black/20" />{" "}
          {/* semi-transparent backdrop */}
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full sm:max-w-sm bg-gray-900 p-6 overflow-y-auto">
            {/* Header inside Drawer */}
            <div className="flex items-center justify-between">
              <a href="/" className="-m-1.5 p-1.5">
                <span className="sr-only">Your Company</span>
                <img
                  alt="Logo"
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                  className="h-8 w-auto dark:hidden"
                />
                <img
                  alt="Logo"
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                  className="h-8 w-auto not-dark:hidden"
                />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md p-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation List */}
            <div className="mt-8 flow-root">
              <div className="-my-6 divide-y divide-gray-200 dark:divide-gray-700">
                {/* Main Nav — only on small screens */}
                <div className="space-y-4 py-6 lg:hidden">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-base font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-gray-800"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>

                {/* Extras — visible on all devices inside drawer */}
                <div className="space-y-4 py-6">
                  {extras.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-base font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-gray-800"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>
    </div>
  );
};

export default Header; 