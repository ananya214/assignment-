"use client";
import { useState } from "react";

const carouselData = [
  {
    title: "Flexible Loan Options",
    info: "Choose from a variety of loan programs to find the best fit for your budget and goals.",
  },
  {
    title: "Fast Pre-Approval",
    info: "Get pre-approved quickly so you can make offers with confidence.",
  },
  {
    title: "Competitive Rates",
    info: "We shop the market to ensure you get the most competitive mortgage rates available.",
  },
  {
    title: "Expert Guidance",
    info: "Our team guides you through every step to make the process seamless.",
  },
];

export default function TwoCardCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselData.length);
  };

  const prevCard = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + carouselData.length) % carouselData.length
    );
  };

  return (
    <div className="w-full bg-white py-24 px-4 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 items-stretch">
        {/* Left Card - always pink */}
        <div
          className="flex-1 p-8 rounded-3xl shadow-lg"
          style={{ backgroundColor: "#D8959B" }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Why choose our mortgage
          </h3>
          <p className="text-white text-base md:text-lg leading-relaxed">
            We make it easy to get the best mortgage for your needs.
            Transparent, simple, and tailored for you.
          </p>
        </div>

        {/* Right Card - carousel */}
        <div className="flex-1 relative p-8 rounded-3xl shadow-lg bg-white border border-gray-200 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-[#D8959B] mb-4">
              {carouselData[currentIndex].title}
            </h3>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              {carouselData[currentIndex].info}
            </p>
          </div>

          {/* Arrows at bottom */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={prevCard}
              className="bg-[#D8959B] text-white rounded-full w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform"
            >
              &lt;
            </button>
            <button
              onClick={nextCard}
              className="bg-[#D8959B] text-white rounded-full w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
