"use client";

import React, { useState, Fragment } from "react";
import {
  Dialog,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "About Us",
    href: "/aboutus",
    submenu: [{ name: "Who We Are", href: "/who-we-are" }],
  },
  {
    name: "Services",
    href: "/services",
    submenu: [
      { name: "Workflow Automation", href: "/workflow" },
      { name: "Ready-to-Deploy Systems", href: "/ready-to-deploy" },
      { name: "SaaS", href: "/saas" },
      { name: "SOPs, Checklists, and Templates", href: "/sop" },
    ],
  },
  {
    name: "Insights",
    href: "/insights",
    submenu: [
      { name: "Solutions", href: "/solutions" },
      { name: "Founder's Talks", href: "/founders-talk" },
      { name: "From idea to impact", href: "/from-idea-to-impact" },
      { name: "Case Studies", href: "/case-studies" },
    ],
  },
  { name: "Contact Us", href: "/contactus" },
  { name: "KSD Blogs", href: "/blogs" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Framer Motion variants for menu animation
  const menuVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="flex items-center justify-between p-6 lg:px-8 bg-transparent">
        {/* Logo */}
        <div className="flex flex-1">
          <a href="/" className="p-1.5">
            <img alt="Logo" src="KSD.png" className="h-8 w-auto" />
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:flex-none lg:gap-x-10 lg:mx-auto">
          {navigation.map((item) =>
            item.submenu ? (
              <Menu as="div" key={item.name} className="relative">
                <MenuButton className="flex items-center text-sm font-semibold text-gray-900 dark:text-white hover:text-indigo-600 focus:outline-none focus:ring-0">
                  {item.name} <ChevronDownIcon className="ml-1 h-4 w-4" />
                </MenuButton>

                <Transition as={Fragment}>
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={menuVariants}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-2 w-56 origin-top rounded-md bg-white dark:bg-gray-800 shadow-lg ring-opacity-5 focus:outline-none focus:ring-0 z-50"
                  >
                    {item.submenu.map((sub) => (
                      <MenuItem key={sub.name}>
                        {({ active }) => (
                          <a
                            href={sub.href}
                            className={`block px-4 py-2 text-sm focus:outline-none focus:ring-0 ${
                              active
                                ? "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                                : "text-gray-700 dark:text-gray-300"
                            }`}
                          >
                            {sub.name}
                          </a>
                        )}
                      </MenuItem>
                    ))}
                    <MenuItem>
                      {({ active }) => (
                        <a
                          href={item.href}
                          className={`block px-4 py-2 text-sm font-semibold focus:outline-none focus:ring-0 ${
                            active
                              ? "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                              : "text-indigo-600 dark:text-indigo-400"
                          }`}
                        >
                          Go to {item.name}
                        </a>
                      )}
                    </MenuItem>
                  </motion.div>
                </Transition>
              </Menu>
            ) : (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold text-gray-900 dark:text-white hover:text-indigo-600 focus:outline-none focus:ring-0"
              >
                {item.name}
              </a>
            )
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-0"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 z-40 bg-black/20" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full sm:max-w-sm bg-gray-900 p-6">
          <div className="flex items-center justify-between">
            <a href="/" className="p-1.5">
              <img alt="Logo" src="KSD.png" className="h-8 w-auto" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md p-2.5 text-gray-300 hover:bg-gray-700 focus:outline-none focus:ring-0"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="mt-6 space-y-2">
            {navigation.map((item) =>
              item.submenu ? (
                <div key={item.name}>
                  <a
                    href={item.href}
                    className="block px-3 py-2 text-base font-semibold text-white hover:bg-gray-800 rounded-lg focus:outline-none focus:ring-0"
                  >
                    {item.name}
                  </a>
                  <div className="ml-4 mt-1 space-y-1">
                    {item.submenu.map((sub) => (
                      <a
                        key={sub.name}
                        href={sub.href}
                        className="block px-3 py-1 text-sm text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg focus:outline-none focus:ring-0"
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-base font-semibold text-white hover:bg-gray-800 rounded-lg focus:outline-none focus:ring-0"
                >
                  {item.name}
                </a>
              )
            )}
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
};

export default Header;
