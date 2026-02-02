"use client";

import Link from "next/link";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Deal {
  _id: string;
  title: string;
  description: string;
  partnerName: string;
  category: string;
  isLocked: boolean;
}

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/deals`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDeals(data);
        } else {
          console.error("Deals API returned:", data);
          setDeals([]);
        }
      })
        .catch((err) => {
            console.error("Fetch error:", err);
            setDeals([]);
        })
      .finally(() => setLoading(false));
  }, []);

return (
  <div className="min-h-screen bg-black text-white px-6 py-12">
    <h1 className="text-4xl font-bold mb-8 text-center">
      Available Startup Deals
    </h1>

    {loading ? (
      <p className="text-center text-gray-400">Loading deals...</p>
    ) : (
      <div className="grid md:grid-cols-3 gap-6">
        {deals.map((deal) => (
          <Link key={deal._id} href={`/deals/${deal._id}`}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`p-6 rounded-xl border cursor-pointer transition ${
                deal.isLocked
                  ? "border-red-500 bg-red-950"
                  : "border-green-500 bg-gray-900"
              }`}
            >
              <h2 className="text-xl font-semibold mb-2">
                {deal.title}
              </h2>

              <p className="text-gray-400 mb-4">
                {deal.description}
              </p>

              <p className="text-sm mb-2">
                Partner: {deal.partnerName}
              </p>

              {deal.isLocked ? (
                <span className="text-red-400 text-sm">
                  🔒 Verification Required
                </span>
              ) : (
                <span className="text-green-400 text-sm">
                  ✅ Available
                </span>
              )}
            </motion.div>
          </Link>
        ))}
      </div>
    )}
  </div>
);


}
