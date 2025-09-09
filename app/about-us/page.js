"use client";
import React, { use } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CompanyTimeline from "./timeline";

const AboutUs = () => {
  return (
    <>
      {/* Navbar in white mode */}
      <Navbar isInSection={true} />

      {/* Hero / Mission Section */}
      <section className="bg-white min-h-screen flex flex-col justify-center items-center text-center px-6">
        <div className="max-w-3xl">
          <h1 className="text-6xl font-extrabold text-[#D8959B] mb-8">
            Our Mission
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            We’re making homeownership simpler, faster — and most importantly,
            more accessible for everyone. By removing the old inefficiencies, we
            help you save time, money, and stress along the way.
          </p>
        </div>
      </section>

      {/* Next Section */}
      <section className="bg-gray-50 py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* Left Side: Text */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#D8959B] mb-6">
              The status quo is broken
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 mb-4">
              The traditional processes around homeownership are opaque and
              stressful. Fees aren’t transparent and some are simply outrageous
              in size. Traditional mortgage lending is rife with unnecessary
              fees and slow, painful processes. It’s a system set up to benefit
              insiders — not you.
            </p>
            <p className="text-lg sm:text-xl text-gray-700 mb-8">
              Better.com CEO, <span className="font-semibold">Vishal Garg</span>
              , set out to change that.
            </p>

            {/* Button */}
            <button className="bg-[#D8959B] text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-[#c97a85] transition">
              Learn more
            </button>
          </div>

          {/* Right Side: Image */}
          <div className="lg:w-1/2 flex justify-center">
            <img
              src="https://i.pinimg.com/736x/59/c3/ab/59c3abd0e0f923c2a78adc701647c3f2.jpg"
              alt="Status quo illustration"
              className="w-full max-w-md lg:max-w-lg h-80 lg:h-[28rem] rounded-xl shadow-lg object-cover"
            />
          </div>
        </div>
      </section>

      {}
      <section className="bg-[#D8959B] py-20 px-6 lg:px-12 text-white">
        <div className="max-w-4xl mx-auto text-left">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            How We’re Changing Things
          </h2>
          <p className="text-base sm:text-lg leading-snug mb-3 opacity-90">
            Homeownership is one of the biggest parts of our lives and economy.
            Yet traditional systems remain outdated, complicated, and filled
            with hidden costs that benefit insiders — not families.
          </p>
          <p className="text-base sm:text-lg leading-snug mb-3 opacity-90">
            That’s why{" "}
            <span className="font-semibold">we’re redefining the process</span>.
            With smart technology and human support, we make it simpler, faster,
            and more approachable.
          </p>
          <p className="text-base sm:text-lg leading-snug opacity-90">
            Our goal: help more people achieve the dream of homeownership
            without unnecessary stress or costs.
          </p>
        </div>
      </section>

      {/* Backed By Section */}
      <section className="bg-white py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-16">
            Backed By
          </h3>

          {/* Logos Grid */}
          <div className="flex flex-wrap justify-center items-center gap-16">
            <div className="flex items-center justify-center bg-gray-100 p-6 rounded-lg">
              <img
                src="https://group.softbank/media/Project/sbg/sbg/themes/custom/sbg/sbg-logo.svg?iar=0"
                alt="SoftBank"
                className="h-14 w-auto object-contain filter grayscale"
              />
            </div>
            <div className="flex items-center justify-center bg-gray-100 p-6 rounded-lg">
              <img
                src="https://www.citi.com/CBOL/IA/Angular/assets/citiredesign.svg"
                alt="Citi"
                className="h-14 w-auto object-contain filter grayscale"
              />
            </div>
            <div className="flex items-center justify-center bg-gray-100 p-6 rounded-lg">
              <img
                src="https://bank.pingan.com/app_inc/pingan/english/images/web-logo.svg"
                alt="Ping An"
                className="h-14 w-auto object-contain filter grayscale"
              />
            </div>
            {}
          </div>
        </div>
      </section>
      <section className="bg-[#F8DDE1] py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center mb-8">
          <h2 className="text-4xl font-extrabold text-[#D8959B]">
            Related Posts
          </h2>
          <p className="text-gray-700 mt-2 max-w-2xl mx-auto">
            Explore insights, updates, and tips to make your homeownership
            journey smoother.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {[
            "Home Buying Tips",
            "Mortgage Insights",
            "Refinancing Guide",
            "HELOC Explained",
            "Better Plus Benefits",
            "Rates & Insights",
            "Smart Home Upgrades",
            "First-Time Buyer Tips",
            "Market Trends",
          ].map((title, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-[#D8959B] p-6 rounded-xl shadow-sm flex flex-col justify-between h-60 w-[24%] min-w-[220px]"
            >
              <h3 className="text-xl font-semibold text-[#D8959B] mb-4">
                {title}
              </h3>
              <p className="text-gray-700 text-sm flex-1">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Curabitur vel sapien vitae nulla posuere dictum.
              </p>
              <button className="mt-4 self-start bg-[#D8959B] text-white px-4 py-2 rounded-full font-semibold hover:bg-[#c97a85] transition">
                Read More
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default AboutUs;
