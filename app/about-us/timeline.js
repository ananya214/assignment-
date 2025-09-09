"use client";
import React, { useState, useEffect } from "react";

const MortgageCalculator = () => {
  const [homePrice, setHomePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [zipCode, setZipCode] = useState(10007);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  const calculatePayment = () => {
    const principal = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    const payment =
      (principal * monthlyRate) /
      (1 - Math.pow(1 + monthlyRate, -numberOfPayments));
    setMonthlyPayment(payment.toFixed(0));
  };

  useEffect(() => {
    calculatePayment();
  }, [homePrice, downPayment, interestRate, loanTerm]);

  return (
    <div className="min-h-screen bg-white flex justify-center items-center py-24 px-4">
      <div
        className="flex flex-col lg:flex-row rounded-3xl shadow-lg p-10 max-w-5xl w-full gap-10"
        style={{ backgroundColor: "#D8959B" }}
      >
        {/* Left side heading */}
        <div className="flex-1 flex items-start">
          <h1 className="text-3xl lg:text-4xl font-semibold text-white leading-snug">
            Estimate your <br /> monthly mortgage payments
          </h1>
        </div>

        {/* Right side form */}
        <div className="flex-1 flex flex-col gap-5">
          {[
            { label: "Home Price $", value: homePrice, set: setHomePrice },
            {
              label: "Down Payment $",
              value: downPayment,
              set: setDownPayment,
            },
            {
              label: "Length of Loan (Years)",
              value: loanTerm,
              set: setLoanTerm,
            },
            {
              label: "Interest Rate %",
              value: interestRate,
              set: setInterestRate,
            },
            { label: "ZIP code", value: zipCode, set: setZipCode },
          ].map((input, idx) => (
            <div key={idx} className="flex flex-col">
              <label className="text-white font-medium mb-1">
                {input.label}
              </label>
              <input
                type="number"
                value={input.value}
                onChange={(e) => input.set(Number(e.target.value))}
                step={input.label === "Interest Rate %" ? "0.01" : "1"}
                className="border-2 border-white rounded-xl px-4 py-2 text-black focus:outline-none focus:ring-2 focus:ring-white shadow-sm transition-all duration-200"
              />
            </div>
          ))}

          {/* Monthly Payment Box */}
          <div className="bg-white p-5 rounded-2xl text-center border-2 border-white mt-4 shadow-inner">
            <h2 className="text-xl font-semibold text-[#D8959B] mb-2">
              Monthly Payment
            </h2>
            <p className="text-2xl md:text-3xl font-bold text-black">
              ${monthlyPayment}/mo
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MortgageCalculator;
