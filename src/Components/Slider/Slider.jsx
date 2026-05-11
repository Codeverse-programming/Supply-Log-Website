// eslint-disable-next-line no-unused-vars
import React from "react";
import logo1 from "../../assets/images/logo-1.png";
import logo2 from "../../assets/images/logo-2.png";
import logo3 from "../../assets/images/logo-3.png";
import logo4 from "../../assets/images/logo-4.png";
import logo5 from "../../assets/images/logo-5.png";
import logo6 from "../../assets/images/logo-6.png";
import logo7 from "../../assets/images/logo-7.png";

function Slider() {
  return (
    <div
      onMouseEnter={(e) => {
        e.currentTarget.style.animationPlayState = "paused";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.animationPlayState = "running";
      }}
      className="slider"
    >
      <div id="slider" class="flex w-max md:animate-scroll gap-3 md:gap-10">
        <img src={logo1} class=" w-fit md:w-full" />
        <img src={logo2} class="w-full" />
        <img src={logo3} class="w-full" />
        <img src={logo4} class="w-full" />
        <img src={logo5} class="w-full" />
        <img src={logo6} class="w-full" />
        <img src={logo7} class="w-full" />

        <img src={logo1} class="w-full" />
        <img src={logo2} class="w-full" />
        <img src={logo3} class="w-full" />
        <img src={logo4} class="w-full" />
        <img src={logo5} class="w-full" />
        <img src={logo6} class="w-full" />
        <img src={logo7} class="w-full" />
      </div>
    </div>
  );
}

export default Slider;
