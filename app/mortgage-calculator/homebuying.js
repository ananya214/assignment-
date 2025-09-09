"use client";

export default function HomeBuyingPower() {
  return (
    <div className="w-full bg-white py-24 px-4 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#D8959B]">
          Check your homebuying power
        </h2>

        {/* Button */}
        <button className="bg-[#D8959B] text-white font-semibold px-8 py-4 rounded-xl text-lg md:text-xl shadow-lg hover:shadow-xl transition-shadow duration-200">
          See what I qualify for
        </button>

        {/* Subtitle */}
        <p className="text-sm md:text-base text-gray-600 mt-4">
          …in as little as 3 minutes – no credit impact
        </p>
      </div>
    </div>
  );
}
