"use client";
import React from "react";

const GotQuestions = () => {
  return (
    <section className="bg-gray-50 py-32 px-4 sm:px-6 lg:px-12 flex justify-center">
      <div className="w-full max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-[#D8959B]">
            Got Questions?
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            We've got answers! Check out our FAQs or contact us for help.
          </p>
        </div>

        {/* 2 by 2 Grid with custom widths */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
          {/* Card 1: narrower */}
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center border-2 border-dotted border-[#B87780]">
            <h3 className="text-xl font-bold mb-4">How to Buy?</h3>
            <p className="text-gray-700 mb-4">
              Steps to get your dream home quickly and easily.
            </p>
            <img
              src="https://i.pinimg.com/736x/60/8d/01/608d01d84a928bc3660b71078efd9713.jpg"
              alt="How to Buy"
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>

          {/* Card 2: wider */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg flex flex-col lg:flex-row items-center gap-6 border-2 border-dotted border-[#B87780]">
            <div className="lg:w-1/2 text-left">
              <h3 className="text-xl font-bold mb-4">Mortgage Options</h3>
              <p className="text-gray-700">
                Learn about the best mortgage options available for you.
              </p>
            </div>
            <div className="lg:w-1/2">
              <img
                src="https://i.pinimg.com/736x/88/c1/46/88c14646375cfb26607dffc109282d74.jpg"
                alt="Mortgage Options"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Card 3: wider */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg flex flex-col lg:flex-row items-center gap-6 border-2 border-dotted border-[#B87780]">
            <div className="lg:w-1/2 text-left">
              <h3 className="text-xl font-bold mb-4">Refinancing Help</h3>
              <p className="text-gray-700">
                Find out how to refinance and save more money on your mortgage.
              </p>
            </div>
            <div className="lg:w-1/2">
              <img
                src="https://i.pinimg.com/1200x/f7/f6/72/f7f67294f7e7aa6bff26184d7483d863.jpg"
                alt="Refinancing Help"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Card 4: narrower */}
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center border-2 border-dotted border-[#B87780]">
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <p className="text-gray-700 mb-4">
              Get in touch for personalized guidance and answers.
            </p>
            <img
              src="https://i.pinimg.com/1200x/19/db/82/19db82324a6e65b63ddb78afc4647ac4.jpg"
              alt="Contact Us"
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GotQuestions;
