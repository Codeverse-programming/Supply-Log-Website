/* eslint-disable no-unused-vars */
import React from "react";
import logo from "../../assets/images/logo.png";
import S from "../../assets/images/S.png";
import { Link } from "react-router-dom";


function Footer() {
  return (
    <footer class="bg-neutral-primary-soft rounded-base shadow-xs relative">
      <hr class="my-6 border-default sm:mx-auto lg:my-8" />
      <div class="w-full max-w-360 mx-auto p-4 py-14">
        <div class="flex items-center justify-between flex-wrap">
          <Link to="/">
            <div class="logo flex items-center gap-1">
              <img src={logo} alt="logo" class="" />
              <div class="text">
                <h1 class=" font-heading-font font-bold text-2xl lg:text-xl xl:text-3xl text-black">
                  Supply<span class=" font-light">Log</span>
                </h1>
                <p class=" text-black tracking-wider font-paragraph-font font-semibold text-[0.5rem] md:text-[1rem] lg:text-[0.8rem] type-b"></p>
              </div>
            </div>
          </Link>
          <ul class="flex gap-10 flex-wrap items-center mt-20 lg:mt-0 text-sm font-medium text-body sm:mb-0">
            <li>
              <Link to="/"
                class=" me-4 md:me-6 font-paragraph-font text-[#717680]">
                Help Center
              </Link>
            </li>
            <li>
              <Link to="/"
                class=" me-4 md:me-6 font-paragraph-font text-[#717680]"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/"
                class=" me-4 md:me-6 font-paragraph-font text-[#717680]"
              >
                Documentation
              </Link>
            </li>
            <li>
              <Link to="/"
                class=" me-4 md:me-6 font-paragraph-font text-[#717680]"
              >
                Terms of Use
              </Link>
            </li>
            <li>
              <Link to="/"
                class=" font-paragraph-font text-[#717680]"
              >
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
        <hr class="my-6 border-default sm:mx-auto lg:my-8" />
        <span
          class="block text-sm text-body text-left md:text-right font-paragraph-font text-[#7C7C7C]"
          id="year"
        >
          © {new Date().getFullYear()} BAO Corporations Ltd
        </span>
      </div>

      <div class="footer-logo absolute right-0 bottom-0 backIndex">
        <img src={S} alt="S" class="w-fit" />
      </div>
    </footer>
  );
}

export default Footer;
