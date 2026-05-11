/* eslint-disable no-unused-vars */
import React from "react";
import "../../index.css";
import logo from "../../assets/images/logo.png";
import { IoMdCloseCircle } from "react-icons/io";
import { FaBarsStaggered } from "react-icons/fa6";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <header class=" flex justify-center items-center w-full zindex px-4 lg:px-14 xl:px-20 py-5 bg-transparent">
        <Link to="/Supply-Log-Website">
          <div class="logo flex items-center gap-1 cursor-pointer">
            <img src={logo} alt="logo" class=" cursor-pointer" />
            <div class="text">
              <h1 class=" font-heading-font text-lg font-bold md:text-2xl lg:text-xl xl:text-3xl text-black">
                Supply<span class=" font-light font-heading">Log</span>
              </h1>
              <p class=" text-black tracking-wider font-paragraph-font font-semibold text-[0.5rem] md:text-[1rem] lg:text-[0.8rem] type-b"></p>
            </div>
          </div>
        </Link>
        <nav class=" flex-1">
          <input type="checkbox" name="burger" id="burger" />
          <ul class=" lg:flex lg:bg-transparent lg:gap-14 lg:items-center lg:justify-center fixed zindex top-0 lg:static w-0 lg:w-full lg:h-full h-full pt-10 lg:pt-0 right-0 transition-all">
            <div className="flex justify-between items-center">
              <Link to="/Supply-Log-Website" class="">
                <div class="logo lg:hidden flex items-center gap-1">
                  <img src={logo} alt="logo" class="" />
                  <div class="text">
                    <h1 class=" font-heading-font text-lg font-bold md:text-2xl lg:text-xl xl:text-2xl text-black">
                      Supply<span class=" font-light">Log</span>
                    </h1>
                    <p class=" text-black tracking-wider font-paragraph-font font-semibold text-[0.5rem] md:text-[1rem] lg:text-[0.8rem] type-b"></p>
                  </div>
                </div>
              </Link>
              <span class=" text-black text-3xl cursor-pointer lg:hidden top-4 mr-10 block right-0">
                <label for="burger">
                  <IoMdCloseCircle className="icon-close" />
                </label>
              </span>
            </div>
            <li class="  font-paragraph-font text-[#a4a7ae] font-normal text-lg lg:text-sm relative mb-5 mt-5 lg:mt-0 lg:mb-0">
              <Link to="/" class=" hover:before:w-0 lg:hover:before:w-full">
                Product
              </Link>
            </li>
            <li class=" font-paragraph-font text-[#a4a7ae] font-normal text-lg lg:text-sm relative mb-5 lg:mb-0">
              <button
                id="dropdownDefaultButton1"
                data-dropdown-toggle="dropdown1"
                class=" inline-flex items-center"
                type="button"
              >
                <Link to="/"
                  class=" hover:before:w-0 lg:hover:before:w-full"
                >
                  How it works
                </Link>
              </button>
            </li>
            <li class=" font-paragraph-font text-[#a4a7ae] font-normal text-lg lg:text-sm relative mb-5 lg:mb-0">
              <Link to ="/"
                class=" hover:before:w-0 lg:hover:before:w-full"
              >
                Modules
              </Link>
            </li>
            <li class=" font-paragraph-font text-[#a4a7ae] font-normal text-lg lg:text-sm relative mb-5 lg:mb-0">
              <Link to="/"
                class=" hover:before:w-0 lg:hover:before:w-full"
              >
                Architecture
              </Link>
            </li>
            <li class=" font-paragraph-font text-[#a4a7ae] font-normal text-lg lg:text-sm relative mb-5 lg:mb-0">
              <Link to="/"
                class=" hover:before:w-0 lg:hover:before:w-full"
              >
                Contact
              </Link>
            </li>
            <div class="button lg:hidden mt-5">
              <Link to="/">
                <button class=" rounded-full px-3 py-3 font-medium  bg-[#8cdd00] text-black border-0 outline-none w-full 0  font-paragraph-font">
                  Request a Demo
                </button>
              </Link>
            </div>
          </ul>
        </nav>
        <div class="other flex items-center gap-5">
          <div class="button hidden md:block">
            <Link to="/">
              <button class=" bg-[#8cdd00] rounded-full px-5 py-3 font-medium text-black border-0 outline-none font-paragraph-font">
                Request a Demo
              </button>
            </Link>
          </div>
          <span class=" text-black text-xl cursor-pointer lg:hidden">
            <label for="burger">
              <FaBarsStaggered />
            </label>
          </span>
        </div>
      </header>
    </>
  );
}

export default Navbar;
