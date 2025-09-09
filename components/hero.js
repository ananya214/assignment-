"use client";
import React, { useEffect, useState } from "react";
import { FaCalculator, FaHandshake, FaHome } from "react-icons/fa";

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // Ensures client-only rendering
  }, []);

  const buttons = [
    { text: "Get Started", type: "primary" },
    { text: "Learn More", type: "secondary" },
  ];

  const features = [
    {
      icon: <FaCalculator className="text-[#D8959B] w-6 h-6" />,
      text: "Easy Mortgage Calculator",
    },
    {
      icon: <FaHandshake className="text-[#D8959B] w-6 h-6" />,
      text: "Expert Guidance",
    },
    {
      icon: <FaHome className="text-[#D8959B] w-6 h-6" />,
      text: "Find Your Dream Home",
    },
  ];

  if (!mounted) return null; // Render nothing on server to avoid mismatch

  return (
    <section className="relative bg-[#D8959B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col lg:flex-row items-center justify-between">
        {/* Text Content */}
        <div className="text-center lg:text-left lg:w-1/2">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
            Find Your Dream Home
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8">
            Use our simple mortgage calculator and expert guidance to make your
            home buying journey smooth and easy.
          </p>

          {/* Buttons */}
          <div className="flex justify-center lg:justify-start gap-4 mb-8">
            {buttons.map((btn, index) => (
              <button
                key={index}
                className={`px-6 py-3 font-semibold rounded-lg shadow-md transition ${
                  btn.type === "primary"
                    ? "bg-white text-[#D8959B] hover:bg-gray-100"
                    : "border-2 border-white text-white hover:bg-white hover:text-[#D8959B]"
                }`}
              >
                {btn.text}
              </button>
            ))}
          </div>

          {/* Features */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white/20 p-4 rounded-lg shadow-md"
              >
                {feature.icon}
                <span className="text-white font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="mt-10 lg:mt-0 lg:w-1/2 flex justify-center">
          <img
            src="https://i.pinimg.com/1200x/34/7c/13/347c13c3f9a5174592c46c36ef6367af.jpg"
            alt="Dream Home"
            className="w-full max-w-md h-96 lg:h-[28rem] object-cover rounded-xl border-2 border-dotted border-black shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
