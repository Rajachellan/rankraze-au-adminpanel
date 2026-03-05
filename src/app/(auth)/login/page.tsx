"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await api.post("/auth/login", { username, password });
      
      // Store token in cookie
      document.cookie = `admin-auth=${result.token}; path=/; max-age=86400; SameSite=Lax`;
      
      window.location.href = "/admin";
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center
      bg-gradient-to-b from-blue-950 via-blue-900 to-blue-800 px-4">

      <div className="w-full max-w-md bg-gray-100 p-6 sm:p-8 rounded-xl shadow-lg
        animate-scaleIn">
        <h1 className="text-2xl font-bold mb-6 text-center animate-fadeIn">
          Admin Login
        </h1>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm border border-red-200">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleLogin}>
          <div className="animate-slideUp delay-100">
            <label htmlFor="username" className="font-semibold text-gray-700">
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-all duration-300 hover:border-blue-400 text-gray-900"
            />
          </div>

          <div className="animate-slideUp delay-200">
            <label htmlFor="password" className="font-semibold text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-all duration-300 hover:border-blue-400 text-gray-900"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-green-600 text-white py-2.5 rounded-lg
            hover:bg-green-700 hover:shadow-lg hover:scale-[1.02] 
            active:scale-[0.98] transition-all duration-300 font-semibold
            disabled:opacity-50 disabled:cursor-not-allowed
            animate-slideUp delay-300"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="text-center mt-4 animate-fadeIn delay-400">
          <Link
            href="/register"
            className="underline text-blue-600 hover:text-red-500 
            transition-colors duration-300"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
