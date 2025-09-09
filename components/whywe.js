"use client";
import React from "react";

const WhyWeBetter = () => {
  return (
    <section className="relative bg-white py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Left Side: Image */}
        <div className="lg:w-1/2 flex justify-center">
          <img
            src="https://i.pinimg.com/736x/98/45/f6/9845f6b3709b74a774304ce29e777db1.jpg"
            alt="Why We Are Better"
            className="w-full max-w-md lg:max-w-lg h-80 lg:h-[28rem] rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* Right Side: Content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#D8959B] mb-6">
            Find Out Why We’re Better
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 mb-4">
            We provide the best service, expert guidance, and a seamless home
            buying journey.
          </p>
          <p className="text-lg sm:text-xl text-gray-700 mb-4">
            Our dedication and expertise ensure you get the perfect home with
            ease and confidence.
          </p>
          <p className="text-lg sm:text-xl text-gray-700 mb-8">
            Thousands of happy homeowners have trusted us to guide them every
            step of the way.
          </p>

          {/* Button */}
          <button className="bg-[#D8959B] text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-[#c97a85] transition">
            See all stories
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyWeBetter;
