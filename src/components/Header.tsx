"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { FiShoppingCart, FiHexagon } from "react-icons/fi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const books = [
    { title: "Atomic Habits", author: "James Clear", image: "/image1.jpeg" },
    {
      title: "The Psychology of Money",
      author: "Morgan Housel",
      image: "/image2.jpeg",
    },
    {
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      image: "/image1.jpeg",
    },
  ];

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        isScrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      {/* ================= TOP BAR ================= */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden text-xl"
            onClick={() => {
              setMobileMenu(!mobileMenu);
              setMobileSearch(false);
            }}
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>

          <Link href="/" className="flex items-center">
            <Image
              src="/logo12.png"
              alt="Logo"
              width={45}
              height={45}
              priority
            />
          </Link>
        </div>

        {/* Desktop Search */}
        <div
          ref={searchRef}
          className="hidden lg:block flex-1 max-w-[900px] mx-8 relative"
        >
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder="Search by title, author, or ISBN..."
            className="w-full pl-10 pr-4 py-3 rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black transition"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden text-lg text-gray-700"
            onClick={() => {
              setMobileSearch(!mobileSearch);
              setMobileMenu(false);
            }}
          >
            <FaSearch />
          </button>

          <Link href="/hive">
            <button className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-black transition">
              <FiHexagon className="text-lg" />
              Hive
            </button>
          </Link>

          <button className="text-lg text-gray-700 hover:text-black transition">
            <FiShoppingCart />
          </button>

          <Link href="/collection/bee-express">
            <button className="hidden md:block bg-gradient-to-r from-[#E7731E] to-[#F9AC24] text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300">
              BeeExpress
            </button>
          </Link>

          <Link href="/account">
            <button className="hidden md:block bg-gradient-to-r from-[#E7731E] to-[#F9AC24] text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300">
              Account
            </button>
          </Link>
        </div>
      </div>

      {/* ================= MOBILE SEARCH ================= */}
      {mobileSearch && (
        <div className="lg:hidden px-4 pb-3 bg-white border-t">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search books..."
              className="w-full pl-10 pr-4 py-2.5 rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>
      )}

      {/* ================= MOBILE MENU ================= */}
      {mobileMenu && (
        <div className="lg:hidden bg-white border-t">
          <div className="flex flex-col px-6 py-4 space-y-3 text-gray-700 font-medium">
            {[
              "Fiction",
              "Non-Fiction",
              "Bestsellers",
              "Science Kits",
              "Children",
              "Comics",
              "DIY Kits",
            ].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(" ", "-")}`}
                onClick={() => setMobileMenu(false)}
                className="hover:text-black transition"
              >
                {item}
              </Link>
            ))}
            <Link
              href="/sale"
              onClick={() => setMobileMenu(false)}
              className="text-red-500"
            >
              Sale
            </Link>
          </div>
        </div>
      )}

      {/* ================= DESKTOP NAV ================= */}
      <nav
        className={`hidden lg:block border-t border-gray-200 bg-white overflow-hidden transition-all duration-300 ${
          isScrolled ? "max-h-0 opacity-0" : "max-h-20 opacity-100"
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-6 py-3 flex gap-8 text-sm font-medium text-gray-600">
          {[
            "Fiction",
            "Non-Fiction",
            "Bestsellers",
            "Science Kits",
            "Children",
            "Comics",
            "DIY Kits",
          ].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase().replace(" ", "-")}`}
              className="hover:text-black transition"
            >
              {item}
            </Link>
          ))}
          <Link
            href="/sale"
            className="text-red-500 hover:text-red-600 transition"
          >
            Sale
          </Link>
        </div>
      </nav>

      {/* ================= MEGA PANEL ================= */}
      <div
        className={`hidden lg:block absolute left-0 top-full w-full bg-gray-100 shadow-lg transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-3 invisible"
        }`}
      >
        <div className="max-w-screen-2xl mx-auto grid grid-cols-3 gap-6 px-8 py-5">
          <div className="border-r border-gray-200 pr-6">
            <h3 className="font-semibold mb-3 text-sm">Trending Searches</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="hover:text-black cursor-pointer transition">
                Atomic Habits
              </p>
              <p className="hover:text-black cursor-pointer transition">
                NCERT Physics
              </p>
              <p className="hover:text-black cursor-pointer transition">
                Comic Books
              </p>
              <p className="hover:text-black cursor-pointer transition">
                DIY Kits
              </p>
            </div>
          </div>

          <div className="border-r border-gray-200 pr-6">
            <h3 className="font-semibold mb-3 text-sm">
              {query ? "Search Results" : "Recommended For You"}
            </h3>

            <div className="space-y-3">
              {query
                ? filteredBooks.map((book, index) => (
                    <div
                      key={index}
                      className="flex gap-3 items-center hover:bg-gray-200 p-2 rounded-md cursor-pointer transition"
                    >
                      <Image
                        src={book.image}
                        alt={book.title}
                        width={45}
                        height={60}
                        className="rounded"
                      />
                      <div>
                        <p className="text-sm font-medium">{book.title}</p>
                        <p className="text-xs text-gray-500">{book.author}</p>
                      </div>
                    </div>
                  ))
                : books.map((book, index) => (
                    <p
                      key={index}
                      className="text-sm hover:text-black cursor-pointer transition"
                    >
                      {book.title} – {book.author}
                    </p>
                  ))}
            </div>
          </div>

          <div>
            <Image
              src="/image2.jpeg"
              alt="Featured"
              width={260}
              height={120}
              className="rounded-md mb-3"
            />
            <h4 className="font-semibold text-sm mb-1">
              Explore Premium Picks
            </h4>
            <p className="text-xs text-gray-600">
              Discover handpicked books and learning kits curated for every
              reader.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
