"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [pathname]);

  const activeStyle = "bg-white text-black px-4 py-2 rounded-lg";
  const normalStyle = "px-4 py-2 rounded-lg hover:bg-white/10 transition";

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black/60 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
      <Link href="/" className="text-xl font-semibold">
        Startup Benefits
      </Link>

      <div className="flex items-center gap-4 text-sm font-medium">

        <Link
          href="/deals"
          className={pathname === "/deals" ? activeStyle : normalStyle}
        >
          Deals
        </Link>

        {isLoggedIn ? (
          <>
            <Link
              href="/dashboard"
              className={pathname === "/dashboard" ? activeStyle : normalStyle}
            >
              Dashboard
            </Link>

            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/";
              }}
              className="text-red-400 px-4 py-2 hover:bg-white/10 rounded-lg transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className={pathname === "/login" ? activeStyle : normalStyle}
            >
              Login
            </Link>

            <Link
              href="/register"
              className={pathname === "/register" ? activeStyle : normalStyle}
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
