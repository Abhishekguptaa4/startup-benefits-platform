"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface Deal {
  _id: string;
  title: string;
  description: string;
  partnerName: string;
  category: string;
  isLocked: boolean;
}

export default function DealDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch deal details
  useEffect(() => {
    if (!id) return;

    fetch(`http://localhost:5000/api/deals/${id}`)
      .then((res) => res.json())
      .then((data) => setDeal(data))
      .catch(() => setError("Failed to load deal"));
  }, [id]);

  // Claim logic
  const handleClaim = async () => {
    if (!deal) return;

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/claims/${deal._id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      setClaimed(true);
      setSuccess("🎉 Deal claimed successfully!");
    } catch (err) {
      setError("Failed to claim deal");
    } finally {
      setLoading(false);
    }
  };

  const handleButtonClick = async () => {
    if (!deal) return;

    if (deal.isLocked) {
      setError("This deal requires account verification.");
      return;
    }

    await handleClaim();
  };

  if (!deal) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-3xl mx-auto bg-gray-900 p-8 rounded-xl border border-white/10 shadow-lg">

        <h1 className="text-4xl font-bold mb-6">{deal.title}</h1>

        <p className="text-gray-400 mb-6">{deal.description}</p>

        <p className="mb-2 text-gray-300">
          <span className="font-semibold text-white">Partner:</span>{" "}
          {deal.partnerName}
        </p>

        <p className="mb-8 text-gray-300">
          <span className="font-semibold text-white">Category:</span>{" "}
          {deal.category}
        </p>

        <button
          onClick={handleButtonClick}
          disabled={loading || claimed}
          className={`w-full px-6 py-3 rounded-lg font-medium transition ${
            claimed
              ? "bg-gray-700 cursor-not-allowed"
              : deal.isLocked
              ? "bg-red-600 hover:bg-red-500"
              : "bg-green-600 hover:bg-green-500"
          }`}
        >
          {claimed
            ? "Already Claimed"
            : deal.isLocked
            ? "Verification Required"
            : loading
            ? "Claiming..."
            : "Claim Deal"}
        </button>

        {/* Success Message */}
        {success && (
          <p className="mt-4 text-green-500 text-sm">
            {success}
          </p>
        )}

        {/* Error Message */}
        {error && (
          <p className="mt-4 text-red-500 text-sm">
            {error}
          </p>
        )}

      </div>
    </div>
  );
}
