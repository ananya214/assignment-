"use client";
import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import MortgageCalculator from "./calculator"; // correct import path
import PreApprovalSteps from "./simple";
import HomeBuyingPower from "./homebuying";
import MortgageInfo from "./info";
import carouselData from "./TwoCardCarousel";
import TwoCardCarousel from "./TwoCardCarousel";

export default function Calculations() {
  return (
    <>
      {/* Navbar */}
      <Navbar isInSection={true} />

      {/* Calculator Section */}
      <MortgageCalculator />

      <>
        <PreApprovalSteps />
      </>
      <>
        <HomeBuyingPower />
      </>

      <>
        <MortgageInfo />
      </>

      <>
        <TwoCardCarousel />
      </>
      {/* Footer */}
      <Footer />
    </>
  );
}
