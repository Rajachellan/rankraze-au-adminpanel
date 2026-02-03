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

      <div className="w-full max-w-md bg-gray-100 p-6 sm:p-8 rounded-xl shadow-lg
        animate-scaleIn">
        <h1 className="text-2xl font-bold mb-6 text-center animate-fadeIn">
          Admin Registration
        </h1>

        <form className="space-y-3">
          <div className="animate-slideUp delay-100">
            <label htmlFor="username" className="font-semibold text-gray-700">
              User Name
            </label>
            <input
              id="username"
              type="text"
              placeholder="Username"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-all duration-300 hover:border-blue-400"
            />
          </div>

          <div className="animate-slideUp delay-200">
            <label htmlFor="email" className="font-semibold text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Email"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-all duration-300 hover:border-blue-400"
            />
          </div>

          <div className="animate-slideUp delay-300">
            <label htmlFor="password" className="font-semibold text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Password"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-all duration-300 hover:border-blue-400"
            />
          </div>

          <div className="animate-slideUp delay-400">
            <label htmlFor="confirmPassword" className="font-semibold text-gray-700">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              className="w-full mt-1 rounded-lg border border-gray-300 px-3 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-all duration-300 hover:border-blue-400"
            />
          </div>
        </form>

        <button
          onClick={handleLogin}
          className="w-full mt-6 bg-green-600 text-white py-2.5 rounded-lg
          hover:bg-green-700 hover:shadow-lg hover:scale-[1.02]
          active:scale-[0.98] transition-all duration-300 font-semibold
          animate-slideUp delay-500"
        >
          Register
        </button>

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
