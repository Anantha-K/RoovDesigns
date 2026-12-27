"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

/** The first page shows as soon as it arrives. Only pages after it ease in. */
let arrived = false;

export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    arrived = true;
  }, []);

  return (
    <motion.div
      initial={arrived ? { opacity: 0, y: 15, filter: "blur(8px)" } : false}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="w-full min-h-screen"
    >
      {children}
    </motion.div>
  );
}
