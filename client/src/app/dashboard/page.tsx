"use client";

import { useEffect, useState } from "react";

interface Claim {
  _id: string;
  status: string;
  deal: {
    title: string;
    partnerName: string;
    description: string;
  };
}

export default function Dashboard() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    // 1️⃣ Fetch user claims
    fetch("http://localhost:5000/api/claims/my", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setClaims(data);
        } else {
          setClaims([]);
        }
      })
      .catch(() => {
        setClaims([]);
      });

    // 2️⃣ Fetch real user profile (verification status)
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/claims/my`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((user) => {
        setIsVerified(user.isVerified);
        setLoading(false);
      })
      .catch(() => {
        setIsVerified(false);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-black text-white px-8 py-12">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">
          Your Claimed Deals
        </h1>

        <span
          className={`px-4 py-1 rounded-full text-sm font-medium ${
            isVerified ? "bg-green-600" : "bg-yellow-600"
          }`}
        >
          {isVerified ? "Verified Account" : "Not Verified"}
        </span>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-800 rounded"></div>
            <div className="h-6 bg-gray-800 rounded"></div>
            <div className="h-6 bg-gray-800 rounded"></div>
        </div>
      ) : claims.length === 0 ? (
        <p className="text-gray-400">No deals claimed yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {claims.map((claim) => (
            <div
              key={claim._id}
              className="p-6 bg-gray-900 rounded-xl border border-white/10 hover:border-white/30 transition"
            >
              <h2 className="text-xl font-semibold mb-2">
                {claim.deal.title}
              </h2>

              <p className="text-gray-400 mb-4">
                {claim.deal.description}
              </p>

              <div className="mt-4 flex justify-between items-center">
                <span className="text-sm text-gray-400">
                  Status:
                </span>

                <span
                  className={`px-3 py-1 text-sm rounded-full font-medium ${
                    claim.status === "approved"
                      ? "bg-green-600"
                      : claim.status === "rejected"
                      ? "bg-red-600"
                      : "bg-yellow-600"
                  }`}
                >
                  {claim.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
