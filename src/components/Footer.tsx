"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
} from "react-icons/fa";
import { SiRazorpay } from "react-icons/si";
import { FiChevronDown } from "react-icons/fi";

export default function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const sections = [
    {
      title: "Shop",
      links: [
        { name: "Fiction", href: "/fiction" },
        { name: "Non-Fiction", href: "/non-fiction" },
        { name: "Bestsellers", href: "/bestsellers" },
        { name: "Science Kits", href: "/science-kits" },
        { name: "Comics", href: "/comics" },
        { name: "DIY Kits", href: "/diy-kits" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Blog", href: "/blog" },
        { name: "Contact", href: "/contact" },
        { name: "Careers", href: "/careers" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Shipping Policy", href: "/shipping-policy" },
        { name: "Privacy Policy", href: "/privacy-policy" },
        { name: "Terms & Conditions", href: "/terms" },
        { name: "FAQ", href: "/faq" },
      ],
    },
  ];

  return (
    <footer className="w-full mt-8 bg-gradient-to-b from-[#f3f4f3] via-[#eceeec] to-[#e8e9e8] border-t border-gray-200 relative overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 py-12 relative z-10">
        {/* ================= TRACK ORDER ================= */}
        <div className="mb-12 border-b border-gray-300 pb-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="animate-fadeIn">
              <h3 className="text-xl font-semibold text-gray-900">
                Track Your Order
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                Enter your order ID below to check delivery status.
              </p>
            </div>

            <form className="flex w-full max-w-md group">
              <input
                type="text"
                placeholder="Enter Order ID"
                className="flex-1 px-4 py-3 rounded-l-full border border-gray-300 bg-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#da272f] focus:shadow-md"
              />
              <button
                type="submit"
                className="bg-[#da272f] text-white px-6 py-3 rounded-r-full transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Track
              </button>
            </form>
          </div>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4 transform transition duration-500 hover:-translate-y-1">
            <div className="flex items-center gap-3">
              <Image
                src="/favicon.ico"
                alt="Logo"
                width={40}
                height={40}
                className="rounded-sm transition-transform duration-500 hover:rotate-12"
              />
              <h3 className="text-xl font-bold text-gray-900">
                Global Book Bees
              </h3>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              Curated collections of books, science kits and comics delivered
              with care for every reader.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-2">
              {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-all duration-300 hover:border-[#da272f] hover:text-[#da272f] hover:scale-110 hover:shadow-md"
                  >
                    <Icon className="text-sm" />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Desktop Links */}
          {sections.map((section) => (
            <div key={section.title} className="hidden lg:block">
              <h4 className="font-semibold text-gray-900 mb-4 relative inline-block">
                {section.title}
                <span className="absolute -bottom-1 left-0 w-8 h-[2px] bg-[#da272f] transition-all duration-500 group-hover:w-full"></span>
              </h4>

              <ul className="space-y-3 text-sm text-gray-600">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="relative group transition-all duration-300"
                    >
                      {link.name}
                      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#da272f] transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ================= MOBILE ACCORDION ================= */}
        <div className="lg:hidden mt-10 space-y-4">
          {sections.map((section) => (
            <div key={section.title} className="border-b border-gray-300 pb-3">
              <button
                onClick={() =>
                  setOpenSection(
                    openSection === section.title ? null : section.title
                  )
                }
                className="w-full flex items-center justify-between font-semibold text-gray-900"
              >
                {section.title}
                <FiChevronDown
                  className={`transition-transform duration-300 ${
                    openSection === section.title ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openSection === section.title ? "max-h-96 mt-3" : "max-h-0"
                }`}
              >
                <ul className="space-y-3 text-sm text-gray-600">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="border-t border-gray-300 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Global Book Bees. All rights reserved.
          </p>

          {/* Payment Icons */}
          <div className="flex items-center gap-6 text-gray-500 text-2xl">
            <FaCcVisa className="transition-all duration-300 hover:text-[#1a1f71] hover:scale-110" />
            <FaCcMastercard className="transition-all duration-300 hover:text-[#eb001b] hover:scale-110" />
            <FaCcPaypal className="transition-all duration-300 hover:text-[#003087] hover:scale-110" />
            <SiRazorpay className="transition-all duration-300 hover:text-[#0c2451] hover:scale-110 text-xl" />
          </div>
        </div>
      </div>

      {/* Subtle Background Glow Effect */}
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#da272f]/10 blur-[120px] rounded-full pointer-events-none"></div>
    </footer>
  );
}
