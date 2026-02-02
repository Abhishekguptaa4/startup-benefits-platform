"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/claims/my`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      localStorage.setItem("token", data.token);
      window.location.href = "/dashboard";

    } catch (err) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black px-6">
      <div className="w-full max-w-md bg-gray-900 border border-white/10 p-10 rounded-2xl shadow-2xl">

        <h1 className="text-3xl font-semibold text-center mb-8 text-white">
          Create Account
        </h1>

        <div className="space-y-5">
          <input
            type="text"
            placeholder="Full name"
            className="w-full p-3 bg-black text-white border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 placeholder-gray-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email address"
            className="w-full p-3 bg-black text-white border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 placeholder-gray-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 bg-black text-white border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 placeholder-gray-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:scale-[1.02] transition duration-300"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </div>

        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-white hover:underline">
            Login
          </a>
        </p>

      </div>
    </div>
  );
}
