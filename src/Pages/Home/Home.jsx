/* eslint-disable no-unused-vars */
import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import "../../index.css";
import Faq from "../../Sections/Faq/Faq.jsx";
import Fixed from "../../Sections/Fixed/Fixed";
import Footer from "../../Sections/Footer/Footer.jsx";
import GetStarted from "../../Sections/GetSarted/GetStarted.jsx";
import Hero from "../../Sections/Hero/Hero";
import Process from "../../Sections/Process/Process";
import SupplyFeature from "../../Sections/SupplyFeature/SupplyFeature";
import Testimonials from "../../Sections/Testimonials/Testimonials";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Fixed />
      <Process />
      <SupplyFeature />
      <Testimonials />
      <Faq />
      <GetStarted />
      <Footer />
    </div>
  );
}

export default Home;
