"use client";

export default function MortgageInfo() {
  return (
    <div className="w-full bg-white py-24 px-4 md:px-12">
      <div className="max-w-5xl mx-auto text-left space-y-6">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#D8959B]">
          Mortgage Calculator with PMI & Taxes
        </h2>

        {/* Paragraphs */}
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          A mortgage calculator for home loans can show your true monthly
          housing costs before you commit to a home loan.
        </p>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Home shoppers balance a lot of numbers: home prices, loan sizes, down
          payments, interest rates, property tax rates, mortgage insurance
          premiums, and so on.
        </p>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          A mortgage payment calculator shows how these variables come together
          to shape a home's monthly payment.
        </p>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          These tools are invaluable for comparing loan scenarios — and Better
          makes it easy by doing the heavy lifting for you. With access to an
          extensive network of investors, Better essentially “shops the market”
          on your behalf to find competitive rates, saving you the time and
          stress of lender-hunting. In fact, The Wall Street Journal named
          Better the Best Lender for Affordability in 2024.
        </p>
      </div>
    </div>
  );
}
