"use client";
import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#FDEEDC] text-gray-800 border-t-4 border-dotted border-[#B87780] mt-0">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Column 1 - About */}
        <div>
          <h3 className="text-lg font-bold text-[#D8959B] mb-4">BetterClone</h3>
          <p className="text-sm">
            BetterClone is a family of companies serving all your homeownership
            needs. From mortgages to inspections, we’ve got you covered.
          </p>
        </div>

        {/* Column 2 - Products */}
        <div>
          <h3 className="text-lg font-bold text-[#D8959B] mb-4">Products</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#">Better Mortgage</Link>
            </li>
            <li>
              <Link href="#">Better Real Estate</Link>
            </li>
            <li>
              <Link href="#">Better Cover</Link>
            </li>
            <li>
              <Link href="#">Better Inspect</Link>
            </li>
            <li>
              <Link href="#">Better Title</Link>
            </li>
          </ul>
        </div>

        {/* Column 3 - Resources */}
        <div>
          <h3 className="text-lg font-bold text-[#D8959B] mb-4">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/mortgage-calculator">Mortgage Calculator</Link>
            </li>
            <li>
              <Link href="#">Home Affordability Calculator</Link>
            </li>
            <li>
              <Link href="#">Rent vs Buy</Link>
            </li>
            <li>
              <Link href="#">Learning Center</Link>
            </li>
            <li>
              <Link href="#">FAQs</Link>
            </li>
          </ul>
        </div>

        {/* Column 4 - Company */}
        <div>
          <h3 className="text-lg font-bold text-[#D8959B] mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about-us">About Us</Link>
            </li>
            <li>
              <Link href="#">Careers</Link>
            </li>
            <li>
              <Link href="#">Media</Link>
            </li>
            <li>
              <Link href="#">Contact Us</Link>
            </li>
            <li>
              <Link href="#">Investor Relations</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t-2 border-dotted border-[#B87780]"></div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
        <p>© {new Date().getFullYear()} BetterClone. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms of Use</Link>
          <Link href="#">Legal</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
