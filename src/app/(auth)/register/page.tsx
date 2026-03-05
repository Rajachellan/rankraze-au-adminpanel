"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      await api.post("/auth/register", { 
        username, 
        email, 
        phone, 
        password 
      });
      
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center
        bg-gradient-to-b from-blue-950 via-blue-900 to-blue-800 px-4">
        <div className="w-full max-w-md bg-gray-100 p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4 text-green-600">Registration Successful!</h2>
          <p className="mb-6 text-gray-700">You can now log in with your credentials.</p>
          <Link
            href="/login"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center
      bg-gradient-to-b from-blue-950 via-blue-900 to-blue-800 px-4">

      <div className="w-full max-w-md bg-gray-100 p-6 sm:p-8 rounded-xl shadow-lg
        animate-scaleIn">
        <h1 className="text-2xl font-bold mb-6 text-center animate-fadeIn">
          Admin Registration
        </h1>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm border border-red-200">
            {error}
          </div>
        )}

        <form className="space-y-3" onSubmit={handleRegister}>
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
            <label htmlFor="email" className="font-semibold text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-all duration-300 hover:border-blue-400 text-gray-900"
            />
          </div>

          <div className="animate-slideUp delay-200">
            <label htmlFor="phone" className="font-semibold text-gray-700">
              Phone
            </label>
            <input
              id="phone"
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-all duration-300 hover:border-blue-400 text-gray-900"
            />
          </div>

          <div className="animate-slideUp delay-300">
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

          <div className="animate-slideUp delay-400">
            <label htmlFor="confirmPassword" className="font-semibold text-gray-700">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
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
            animate-slideUp delay-500"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="text-center mt-4 animate-fadeIn delay-500">
          <Link
            href="/login"
            className="underline text-blue-600 hover:text-red-500
            transition-colors duration-300"
          >
            Already have an account? Login
          </Link>
        </div>
      </div>
    </div>
  );
}
