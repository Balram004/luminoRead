// src/components/Toast.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Toast({ message = "", show = false, type = "success" }) {
  const bg =
    type === "success"
      ? "bg-green-600"
      : type === "error"
      ? "bg-red-600"
      : "bg-gray-800";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className={`fixed top-5 right-5 z-[9999] ${bg} text-white px-4 py-2 rounded-lg shadow-lg backdrop-blur-md max-w-xs`}
        >
          <div className="text-sm font-medium">{message}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
