"use client";

import { useEffect, useState } from "react";

interface Claim {
  _id: string;
  status: string;
  user: {
    name: string;
    email: string;
  };
  deal: {
    title: string;
  };
}

export default function AdminPage() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchClaims = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    const res = await fetch("http://localhost:5000/api/admin/claims", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (Array.isArray(data)) {
      setClaims(data);
    } else {
      setClaims([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchClaims();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const token = localStorage.getItem("token");

    await fetch(
      `http://localhost:5000/api/admin/claims/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    fetchClaims(); // refresh after update
  };

  return (
    <div className="min-h-screen bg-black text-white px-8 py-12">
      <h1 className="text-4xl font-bold mb-10">Admin Panel</h1>

      {loading ? (
        <p className="text-gray-400">Loading claims...</p>
      ) : claims.length === 0 ? (
        <p className="text-gray-400">No claims found.</p>
      ) : (
        <div className="space-y-6">
          {claims.map((claim) => (
            <div
              key={claim._id}
              className="p-6 bg-gray-900 rounded-xl border border-white/10"
            >
              <h2 className="text-lg font-semibold mb-2">
                {claim.deal.title}
              </h2>

              <p className="text-gray-400 text-sm mb-2">
                User: {claim.user.name} ({claim.user.email})
              </p>

              <p className="mb-4">
                Status:{" "}
                <span
                  className={`px-3 py-1 text-sm rounded-full ${
                    claim.status === "approved"
                      ? "bg-green-600"
                      : claim.status === "rejected"
                      ? "bg-red-600"
                      : "bg-yellow-600"
                  }`}
                >
                  {claim.status}
                </span>
              </p>

              {claim.status === "pending" && (
                <div className="flex gap-4">
                  <button
                    onClick={() => updateStatus(claim._id, "approved")}
                    className="bg-green-600 px-4 py-2 rounded-lg"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => updateStatus(claim._id, "rejected")}
                    className="bg-red-600 px-4 py-2 rounded-lg"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
