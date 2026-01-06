"use client";

import Link from "next/link";

export default function LoginPage() {
  const handleLogin = () => {
    document.cookie = "admin-auth=true; path=/";
    window.location.href = "/admin";
  };

  return (
    <div className="min-h-screen flex items-center justify-center
      bg-gradient-to-b from-blue-950 via-blue-900 to-blue-800 px-4">

      <div className="w-full max-w-md bg-gray-100 p-6 sm:p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Admin Registration
        </h1>

        <form className="space-y-3">
          <div>
            <label htmlFor="username" className="font-semibold text-gray-700">
              User Name
            </label>
            <input
              id="username"
              type="text"
              placeholder="Username"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="font-semibold text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Email"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="font-semibold text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Password"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="font-semibold text-gray-700">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </form>

        <button
          onClick={handleLogin}
          className="w-full mt-6 bg-green-600 text-white py-2.5 rounded-lg
          hover:bg-green-700 transition font-semibold"
        >
          Register
        </button>

        <div className="text-center mt-4">
          <Link
            href="/login"
            className="underline text-blue-600 hover:text-red-500"
          >
            Already have an account? Login
          </Link>
        </div>
      </div>
    </div>
  );
}
