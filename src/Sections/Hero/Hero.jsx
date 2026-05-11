// eslint-disable-next-line no-unused-vars
import React from "react";
import avatar from "../../assets/images/Avatar.png";
import hero from "../../assets/images/hero-img.png";
import circle from "../../assets/images/bottom-circle.png";
import vector from "../../assets/images/Vector 6.png";
import Slider from "../../Components/Slider/Slider";
import { Link } from "react-router-dom";


function Hero() {
  return (
    <section class="hero relative">
      <div class="padding-container pt-10">
        <div class="grid-container grid grid-cols-12 justify-center items-center">
          <div class="hero-text col-span-12 text-center px-3">
            <button class=" font-heading-font bg-[#ebf9d2] rounded-full py-1 px-3 border-2 border-[#a4a7ae] text-xs font-bold mb-3">
              Event-Based Layer
            </button>
            <h1 class=" text-3xl md:text-6xl py-3 font-heading-font font-semibold text-[#44403C]">
              Connected Supply <br class=" md:hidden" /> Chain{" "}
              <br class=" hidden lg:block" /> visibility, Built on Events
            </h1>
            <p class=" font-paragraph-font font-medium pt-3 text-[#79716B]">
              Supply Log connects operational systems through a shared
              event-based architecture, enabling real-time{" "}
              <br class=" hidden xl:block" />
              traceability, earlier risk detection, and cross-functional
              visibility, <br class=" xl:hidden" />
              without replacing existing tools.
            </p>
            <div class="button mt-5 flex gap-3 items-center justify-center">
              <Link to="/contact">
                <button class=" bg-[#8cdd00] rounded-full px-3 md:px-5 py-2 md:py-3 font-medium text-black border-0 outline-none font-paragraph-font">
                  Request a Demo
                </button>
              </Link>
              <Link to="/contact">
                <button class=" bg-transparent rounded-full px-3 md:px-5 py-2 md:py-3 font-normal text-black border-2 border-[#a4a7ae] outline-none font-paragraph-font">
                  See how it works
                </button>
              </Link>
            </div>
            <div class="avatar flex items-center justify-center mt-5 gap-2">
              <img src={avatar} alt="avatar" class="" />
              <p class=" font-paragraph-font text-xs font-medium">
                Validated with real manufacturing workflows
              </p>
            </div>
          </div>
          <div class="hero-img col-span-12 self-center relative">
            <img src={hero} alt="hero-img" class=" w-fit" />
            <div class="top absolute bottom-0 left-0 backIndex w-full">
              <img src={circle} alt="bg-eclipse" class=" w-full" />
            </div>
          </div>
        </div>
      </div>

      <div class="vector absolute bottom-0 right-0 w-full backIndex">
        <img src={vector} alt="bg-eclipse" class=" w-full" />
      </div>

      <div class="logos">
        <div class="relative overflow-hidden">
          <div class="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-linear-to-r from-white to-transparent"></div>
          <div class="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-linear-to-l from-white to-transparent"></div>

          <Slider />
        </div>
      </div>
    </section>
  );
}

export default Hero;
