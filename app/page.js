// app/page.js
import Hero from "../components/hero";
import WhyWeBetter from "../components/whywe";
import GotQuestions from "../components/GotQuestions";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyWeBetter />
      <GotQuestions />
      <Footer />
    </>
  );
}
