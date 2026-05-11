/* eslint-disable no-unused-vars */
import React from "react";
import fixedIcon from "../../assets/images/fixed-icon.png";
import fixedIcon2 from "../../assets/images/fixed-icon-2.png";
import fixedIcon3 from "../../assets/images/fixed-icon-3.png";
import fixedIcon4 from "../../assets/images/fixed-icon-4.png";
import fixedIcon5 from "../../assets/images/fixed-icon5.png";
import fixedIcon6 from "../../assets/images/fixed-icon6.png";
import fixedIcon7 from "../../assets/images/fixed-icon7.png";
import fixedIcon8 from "../../assets/images/fixed-icon8.png";
import { PiLessThanLight } from "react-icons/pi";
import { PiGreaterThanLight } from "react-icons/pi";
import Slider from "../../Components/FixedSlider/FixedSlider";

function Fixed() {
  return (
    <section class="what-we-fixed">
      <div class="padding-container pt-24 pb-5">
        <div class="heading text-center px-5">
          <small class="font-sub-heading-font text-gray-400 block pb-5">
            OPERATIONAL CHALLENGES FIXED
          </small>
          <h1 class=" font-heading-font text-3xl md:text-5xl xl:text-6xl pb-3 font-medium">
            What We <span class=" text-bg1">Fixed</span>
          </h1>
          <p class=" text-sm md:text-lg font-paragraph-font text-[#535862]">
            From inventory confusion to invoicing errors, SupplyLog resolves the
            operational breakdowns that disrupt <br class=" hidden xl:block" />{" "}
            procurement, logistics, finance, and fulfilment
          </p>
        </div>

        <div class="max-w-360 mx-auto px-6 py-20">
          <div class="relative overflow-hidden">
            <div
              id="slider1"
              class="flex transition-transform duration-500 ease-in-out"
            >
              
             <Slider />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Fixed;
