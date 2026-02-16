"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <main className="w-full h-[90vh] flex flex-col lg:flex-row overflow-hidden">
      {/* ================= LEFT SIDE ================= */}
      <div className="w-full lg:w-1/2 bg-[#f3f3f3] flex items-center justify-center">
        <div className="w-full max-w-md px-8">
          <h1 className="text-3xl font-semibold mb-2">Create Account</h1>
          <p className="text-gray-600 mb-6">Join Global Book Bees today</p>

          {/* Full Name */}
          <div className="mb-4">
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full mt-2 px-4 py-3 rounded-md border bg-white focus:outline-none focus:ring-2 focus:ring-black transition"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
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
              placeholder="Create password"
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

          {/* Confirm Password */}
          <div className="mb-6 relative">
            <label className="text-sm text-gray-600">Confirm Password</label>
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm password"
              className="w-full mt-2 px-4 py-3 rounded-md border bg-white focus:outline-none focus:ring-2 focus:ring-black transition"
            />

            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-4 top-[42px] text-gray-500"
            >
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Register Button */}
          <button className="w-full bg-black text-white py-3 rounded-md font-medium hover:opacity-90 transition">
            Register
          </button>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-600 mt-5">
            Already have an account?{" "}
            <Link
              href="/account"
              className="font-medium text-black hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}
      <div className="hidden lg:block lg:w-1/2 relative h-full">
        <Image
          src="/image1.jpeg"
          alt="Register Illustration"
          fill
          priority
          className="object-cover"
        />
      </div>
    </main>
  );
}
