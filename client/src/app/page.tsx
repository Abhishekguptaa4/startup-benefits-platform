"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex flex-col items-center justify-center px-6 text-center">
      
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-bold mb-6"
      >
        Unlock Exclusive Startup Benefits
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-gray-400 text-lg max-w-2xl mb-10"
      >
        Get access to premium SaaS tools, cloud credits, and startup perks —
        all in one place.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Link
          href="/deals"
          className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:scale-105 transition duration-300 shadow-lg"
        >
          Explore Deals
        </Link>
      </motion.div>

    </main>
  );
}
