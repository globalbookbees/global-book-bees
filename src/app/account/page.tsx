"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function AccountPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="w-full min-h-screen flex flex-col lg:flex-row">
      {/* ================= LEFT SIDE ================= */}
      <div className="w-full lg:w-1/2 bg-[#f3f3f3] flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-semibold mb-2">Welcome!</h1>
          <p className="text-gray-600 mb-8">Sign in to your account</p>

          {/* Email */}
          <div className="mb-5">
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-2 px-4 py-3 rounded-md border bg-white focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>

          {/* Password */}
          <div className="mb-4 relative">
            <label className="text-sm text-gray-600">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              className="w-full mt-2 px-4 py-3 rounded-md border bg-white focus:outline-none focus:ring-2 focus:ring-black transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-[42px] text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Remember + Forgot */}
          <div className="flex justify-between items-center mb-6 text-sm text-gray-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <button className="hover:text-black transition">
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <button className="w-full bg-black text-white py-3 rounded-md font-medium hover:opacity-90 transition">
            Login
          </button>

          {/* Google Button */}
          <button className="w-full mt-4 border py-3 rounded-md flex items-center justify-center gap-2 text-sm hover:bg-gray-100 transition">
            <Image
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              width={18}
              height={18}
            />
            Sign in with Google
          </button>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Don’t have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-black hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <Image
          src="/image1.jpeg"
          alt="Login Illustration"
          fill
          priority
          className="object-cover"
        />
      </div>
    </main>
  );
}
