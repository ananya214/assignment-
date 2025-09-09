"use client";

import { useState, useEffect } from "react";

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [loanTerm, setLoanTerm] = useState(30);
  const [interestRate, setInterestRate] = useState(6.5);
  const [propertyTax, setPropertyTax] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    calculateMortgage();
  }, [homePrice, downPayment, loanTerm, interestRate, propertyTax]);

  const calculateMortgage = () => {
    const principal = homePrice - downPayment;
    const monthlyInterest = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    const monthly =
      (principal *
        monthlyInterest *
        Math.pow(1 + monthlyInterest, numberOfPayments)) /
      (Math.pow(1 + monthlyInterest, numberOfPayments) - 1);

    const totalMonthly = monthly + propertyTax / 12;
    setMonthlyPayment(totalMonthly.toFixed(2));
  };

  return (
    <div className="w-full bg-white py-24 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Heading aligned with card */}
        <h2
          className="text-2xl md:text-3xl font-semibold mb-6 md:mb-10 text-left"
          style={{ color: "#D8959B" }}
        >
          Estimate your monthly <br /> mortgage payments
        </h2>

        {/* Calculator Card */}
        <div className="bg-pink-50 shadow-md rounded-3xl p-10 md:p-14 border border-pink-200">
          {/* Horizontal Inputs */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {[
              {
                label: "Home Price ($)",
                value: homePrice,
                setValue: setHomePrice,
                w: "w-40 md:w-48",
              },
              {
                label: "Down Payment ($)",
                value: downPayment,
                setValue: setDownPayment,
                w: "w-40 md:w-48",
              },
              {
                label: "Loan Term (yrs)",
                value: loanTerm,
                setValue: setLoanTerm,
                w: "w-28 md:w-36",
              },
              {
                label: "Interest Rate (%)",
                value: interestRate,
                setValue: setInterestRate,
                w: "w-28 md:w-36",
              },
              {
                label: "Property Tax ($)",
                value: propertyTax,
                setValue: setPropertyTax,
                w: "w-28 md:w-36",
              },
            ].map((input, idx) => (
              <div key={idx} className={`flex flex-col ${input.w}`}>
                <label className="mb-2 text-sm md:text-base font-medium text-pink-600">
                  {input.label}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={input.value}
                  onChange={(e) => input.setValue(Number(e.target.value))}
                  className="border-2 border-pink-200 rounded-xl p-3 text-center font-medium text-pink-700 placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100 shadow-sm transition-all duration-200"
                />
              </div>
            ))}
          </div>

          {/* Monthly Payment */}
          <div className="mt-14 p-6 bg-white rounded-2xl text-center text-lg md:text-xl font-semibold text-pink-700 shadow-md border border-pink-200">
            Estimated Monthly Payment:{" "}
            <span className="text-pink-900 font-bold">${monthlyPayment}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
