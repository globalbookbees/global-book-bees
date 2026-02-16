"use client";

import { useState } from "react";
import {
  FaSchool,
  FaBuilding,
  FaBook,
  FaCheckCircle,
  FaTruck,
  FaTags,
} from "react-icons/fa";

export default function BulkEnquiry() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    quantity: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section className="bg-[#1F2937] py-12">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-center">
        {/* ================= LEFT SIDE ================= */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-3">
            Bulk Book Orders <span className="text-[#F9AC24]">Made Simple</span>
          </h2>

          <p className="text-gray-300 mb-6 max-w-lg text-sm leading-relaxed">
            Special pricing for institutions, coaching centers and libraries.
            Fast delivery. Dedicated account support. Competitive margins.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-[#2A3546] p-3 rounded-lg text-gray-200 text-sm flex gap-3 items-start">
              <FaTags className="text-[#F9AC24] mt-1" />
              Special Institutional Discounts
            </div>

            <div className="bg-[#2A3546] p-3 rounded-lg text-gray-200 text-sm flex gap-3 items-start">
              <FaTruck className="text-[#F9AC24] mt-1" />
              Priority Nationwide Delivery
            </div>

            <div className="bg-[#2A3546] p-3 rounded-lg text-gray-200 text-sm flex gap-3 items-start">
              <FaSchool className="text-[#F9AC24] mt-1" />
              Schools & Colleges
            </div>

            <div className="bg-[#2A3546] p-3 rounded-lg text-gray-200 text-sm flex gap-3 items-start">
              <FaBuilding className="text-[#F9AC24] mt-1" />
              Coaching & Corporate
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 text-gray-300 text-sm">
            <div>
              <p className="text-lg font-bold text-white">500+</p>
              Institutions Served
            </div>
            <div>
              <p className="text-lg font-bold text-white">24hr</p>
              Response Time
            </div>
          </div>
        </div>

        {/* ================= RIGHT FORM ================= */}
        <div className="bg-white rounded-xl shadow-xl p-6">
          {!submitted ? (
            <>
              <h3 className="text-base font-semibold mb-4">
                Request a Bulk Quote
              </h3>

              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#E7731E] outline-none transition"
                />

                <input
                  type="text"
                  name="organization"
                  placeholder="Organization Name"
                  required
                  value={formData.organization}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#E7731E] outline-none transition"
                />

                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#E7731E] outline-none transition"
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#E7731E] outline-none transition"
                  />
                </div>

                <input
                  type="number"
                  name="quantity"
                  placeholder="Estimated Quantity"
                  required
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#E7731E] outline-none transition"
                />

                <textarea
                  name="message"
                  rows={3}
                  placeholder="Tell us which books / categories you need..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#E7731E] outline-none transition"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#E7731E] to-[#F9AC24] text-white py-2 rounded-full font-medium hover:scale-[1.02] transition-all duration-300"
                >
                  {loading ? "Sending..." : "Get Bulk Quote"}
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-8">
              <FaCheckCircle className="text-green-500 text-4xl mb-3" />
              <h4 className="text-base font-semibold mb-1">
                Request Submitted!
              </h4>
              <p className="text-gray-600 text-sm">
                Our team will contact you within 24 hours.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
