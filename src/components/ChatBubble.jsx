"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="mb-3 w-72 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900"
          >
            <div className="p-3 border-b border-gray-200 dark:border-gray-700">
              <h2 className="font-semibold text-gray-800 dark:text-gray-100">
                How may I help you?
              </h2>
            </div>
            <div className="p-3 text-sm text-gray-600 dark:text-gray-300 h-40 overflow-y-auto">
              <p>Hello 👋, feel free to ask me anything!</p>
            </div>
            <div className="p-2 border-t border-gray-200 dark:border-gray-700 flex items-center gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 px-3 py-1.5 rounded-lg text-sm bg-gray-100 dark:bg-gray-800 focus:outline-none"
              />
              <button className="text-blue-500 dark:text-blue-400 font-medium">
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bubble */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-full shadow-lg bg-blue-600 text-white dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 transition"
      >
        <MessageCircle className="w-5 h-5" />
        {!isOpen && <span className="text-sm font-medium">How may I help you?</span>}
      </button>
    </div>
  );
}
