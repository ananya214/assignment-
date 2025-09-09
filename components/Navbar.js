"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar({ isInSection = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Dynamic classes for background and text
  const bgClass = isInSection ? "bg-white" : "bg-[#D8959B]";
  const textClass = isInSection ? "text-[#D8959B]" : "text-white";
  const borderClass = isInSection ? "border-[#D8959B]" : "border-[#B87780]";

  return (
    <nav
      className={`${bgClass} ${textClass} fixed w-full z-10 shadow-md border-b-2 ${borderClass} transition-colors duration-500`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left section: Logo + Links */}
        <div className="flex items-center space-x-16">
          <div className={`text-2xl font-bold ml-4 ${textClass}`}>
            <Link href="/">BetterClone</Link>
          </div>
          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-12 font-medium">
            <li>
              <Link className={textClass} href="/buy">
                Buy
              </Link>
            </li>
            <li>
              <Link className={textClass} href="/refinance">
                Refinance
              </Link>
            </li>
            <li>
              <Link className={textClass} href="/heloc">
                HELOC
              </Link>
            </li>
            <li>
              <Link className={textClass} href="/rates">
                Rates
              </Link>
            </li>
            <li>
              <Link className={textClass} href="/betterplus">
                Better+
              </Link>
            </li>
          </ul>
        </div>

        {/* Right section: Call + Sign in */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            className={`bg-white ${
              isInSection
                ? "text-[#D8959B] border-[#D8959B]"
                : "text-[#B87780] border-[#B87780]"
            } px-3 py-1 rounded-full font-bold hover:bg-[#F2E0E2] transition border-2`}
          >
            📞
          </button>
          <Link
            className={`${textClass} font-semibold hover:underline`}
            href="/sign-in"
          >
            Sign in
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul
          className={`md:hidden px-6 pb-4 space-y-2 border-t-2 ${borderClass}`}
        >
          <li>
            <Link className={textClass} href="/buy">
              Buy
            </Link>
          </li>
          <li>
            <Link className={textClass} href="/refinance">
              Refinance
            </Link>
          </li>
          <li>
            <Link className={textClass} href="/heloc">
              HELOC
            </Link>
          </li>
          <li>
            <Link className={textClass} href="/rates">
              Rates
            </Link>
          </li>
          <li>
            <Link className={textClass} href="/betterplus">
              Better+
            </Link>
          </li>
          <li>
            <Link className={textClass} href="/sign-in">
              Sign in
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
