"use client";
import React, { useEffect, useRef, useState } from "react";
import Hero from "./hero";
import Navbar from "./Navbar";
import WhyWeBetter from "./whywe";

const HomePage = () => {
  const sectionRef = useRef(null);
  const [isInSection, setIsInSection] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInSection(entry.isIntersecting),
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => sectionRef.current && observer.unobserve(sectionRef.current);
  }, []);

  return (
    <div>
      <Navbar isInSection={isInSection} />
      <Hero />
      <div ref={sectionRef}>
        <WhyWeBetter />
      </div>
    </div>
  );
};

export default HomePage;
