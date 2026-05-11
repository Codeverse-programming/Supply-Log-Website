/* eslint-disable no-unused-vars */
import React from "react";
import users from "../../assets/images/users.png";
import users2 from "../../assets/images/users2.png";
import users3 from "../../assets/images/users3.png";
import users4 from "../../assets/images/users4.png";
import users5 from "../../assets/images/users5.png";
import users6 from "../../assets/images/users6.png";
import ellipse8 from "../../assets/images/Ellipse 8.png";
import gradient from "../../assets/images/Gradient.png";
import { LiaStarSolid } from "react-icons/lia";
import { IoIosStarOutline } from "react-icons/io";
import { useState } from "react";

function Testimonials() {
  const [open, setOpen] = useState(false);

  const toggleTestimonials = () => {
    setOpen(!open);
  };

  return (
    <section class="testimonial">
      <div class="padding-container py-10">
        <div class="heading text-center px-3">
          <small class="font-sub-heading-font text-gray-400 block pb-5 tracking-widest">
            TESTIMONIALS
          </small>
          <h1 class=" font-heading-font text-3xl lg:text-5xl xl:text-6xl pb-3 font-medium">
            Trusted by Leading Operations Teams
          </h1>
          <p class=" font-paragraph-font text-[#535862] py-3">
            From procurement to finance, SupplyLog helps operational teams
            reduce friction, improve control, and execute with{" "}
            <br class=" hidden lg:block" /> confidence.
          </p>
        </div>

        <div
          className={`testimonials-container mt-10 max-w-360 overflow-hidden transition-all duration-500 mx-auto px-6 relative ${
            open ? "max-h-full" : "max-h-240"
          }`}
        >
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="grid gap-4 h-fit md:mt-24">
              <div class=" bg-[#FAFAF9] rounded-2xl p-5 px-8">
                <div class="stars flex-wrap flex items-center gap-1">
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                </div>

                <p class=" text-[#79716B] font-paragraph-font mt-20">
                  “SupplyLog's real-time tracking transformed our delivery
                  accuracy. We reduced delays by 30% in the first quarter.”
                </p>
                <div class="users flex items-center gap-3 mt-16">
                  <img src={users} alt="users" />
                  <div class="user-names">
                    <h3 class=" font-heading-font text-[#292524] font-medium">
                      Marta Silva
                    </h3>
                    <p class=" font-paragraph-font text-[#79716B] text-xs">
                      SaaS Sales Consulant, Warsaw
                    </p>
                  </div>
                </div>
              </div>
              <div class=" bg-[#FAFAF9] rounded-2xl p-5 px-8">
                <div class="stars flex-wrap flex items-center gap-1">
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                </div>

                <p class=" text-[#79716B] font-paragraph-font mt-20">
                  “The structured workflows in SupplyLog have streamlined our
                  procurement process, cutting costs by 15%.”
                </p>
                <div class="users flex items-center gap-3 mt-16">
                  <img src={users4} alt="users" />
                  <div class="user-names">
                    <h3 class=" font-heading-font text-[#292524] font-medium">
                      Ray Kowalski
                    </h3>
                    <p class=" font-paragraph-font text-[#79716B] text-xs">
                      Product Designer, Madrid
                    </p>
                  </div>
                </div>
              </div>
              <div class=" bg-[#FAFAF9] rounded-2xl p-5 px-8">
                <div class="stars flex-wrap flex items-center gap-1">
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                </div>

                <p class=" text-[#79716B] font-paragraph-font mt-20">
                  “The structured workflows in SupplyLog have streamlined our
                  procurement process, cutting costs by 15%.”
                </p>
                <div class="users flex items-center gap-3 mt-16">
                  <img src={users4} alt="users" />
                  <div class="user-names">
                    <h3 class=" font-heading-font text-[#292524] font-medium">
                      Ray Kowalski
                    </h3>
                    <p class=" font-paragraph-font text-[#79716B] text-xs">
                      Product Designer, Madrid
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div class="grid gap-4">
              <div class=" bg-[#FAFAF9] rounded-2xl p-5 px-8">
                <div class="stars flex-wrap flex items-center gap-1">
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                </div>

                <p class=" text-[#79716B] font-paragraph-font mt-20">
                  “SupplyLog's verified data gives us confidence in our supply
                  chain. Screening time is down, and decision-making is faster.”
                </p>
                <div class="users flex items-center gap-3 mt-16">
                  <img src={users2} alt="users" />
                  <div class="user-names">
                    <h3 class=" font-heading-font text-[#292524] font-medium">
                      Olivia Ncube
                    </h3>
                    <p class=" font-paragraph-font text-[#79716B] text-xs">
                      HR Manager, SumCo
                    </p>
                  </div>
                </div>
              </div>
              <div class=" bg-[#FAFAF9] rounded-2xl p-5 px-8">
                <div class="stars flex-wrap flex items-center gap-1">
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <IoIosStarOutline />
                </div>

                <p class=" text-[#79716B] font-paragraph-font mt-20">
                  “The finance module ensures our invoices are accurate and
                  aligned with operations. A must-have for financial
                  compliance.”
                </p>
                <div class="users flex items-center gap-3 mt-16">
                  <img src={users6} alt="users" />
                  <div class="user-names">
                    <h3 class=" font-heading-font text-[#292524] font-medium">
                      Nnamdi Okeke
                    </h3>
                    <p class=" font-paragraph-font text-[#79716B] text-xs">
                      Frontend Developer, Nairobi
                    </p>
                  </div>
                </div>
              </div>
              <div class=" bg-[#FAFAF9] rounded-2xl p-5 px-8">
                <div class="stars flex-wrap flex items-center gap-1">
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                </div>

                <p class=" text-[#79716B] font-paragraph-font mt-20">
                  “The finance module ensures our invoices are accurate and
                  aligned with operations. A must-have for financial
                  compliance.”
                </p>
                <div class="users flex items-center gap-3 mt-16">
                  <img src={users6} alt="users" />
                  <div class="user-names">
                    <h3 class=" font-heading-font text-[#292524] font-medium">
                      Nnamdi Okeke
                    </h3>
                    <p class=" font-paragraph-font text-[#79716B] text-xs">
                      Frontend Developer, Nairobi
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div class="grid gap-4 md:mt-24">
              <div class=" bg-[#FAFAF9] rounded-2xl p-5 px-8 h-auto">
                <div class="stars flex-wrap flex items-center gap-1">
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <IoIosStarOutline />
                </div>

                <p class=" text-[#79716B] font-paragraph-font mt-20">
                  “The analytics dashboard provides insights into our supply
                  chain performance, helping us identify bottlenecks and improve
                  efficiency.”
                </p>
                <div class="users flex items-center gap-3 mt-16">
                  <img src={users3} alt="users" />
                  <div class="user-names">
                    <h3 class=" font-heading-font text-[#292524] font-medium">
                      Eelena Rossi
                    </h3>
                    <p class=" font-paragraph-font text-[#79716B] text-xs">
                      Digital Marketer, Rome
                    </p>
                  </div>
                </div>
              </div>
              <div class=" bg-[#FAFAF9] rounded-2xl p-5 px-8 h-auto">
                <div class="stars flex-wrap flex items-center gap-1">
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                </div>

                <p class=" text-[#79716B] font-paragraph-font mt-20">
                  “SupplyLog has made our supply chain transparent and
                  trustworthy, ensuring compliance and reducing risks.”
                </p>
                <div class="users flex items-center gap-3 mt-16">
                  <img src={users5} alt="users" />
                  <div class="user-names">
                    <h3 class=" font-heading-font text-[#292524] font-medium">
                      Jonas Weber
                    </h3>
                    <p class=" font-paragraph-font text-[#79716B] text-xs">
                      Education Consultant, Munich
                    </p>
                  </div>
                </div>
              </div>
              <div class=" bg-[#FAFAF9] rounded-2xl p-5 px-8 h-auto">
                <div class="stars flex-wrap flex items-center gap-1">
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                  <LiaStarSolid className=" text-[#FFC700] text-xl font-bold" />
                </div>

                <p class=" text-[#79716B] font-paragraph-font mt-20">
                  “SupplyLog has made our supply chain transparent and
                  trustworthy, ensuring compliance and reducing risks.”
                </p>
                <div class="users flex items-center gap-3 mt-16">
                  <img src={users5} alt="users" />
                  <div class="user-names">
                    <h3 class=" font-heading-font text-[#292524] font-medium">
                      Jonas Weber
                    </h3>
                    <p class=" font-paragraph-font text-[#79716B] text-xs">
                      Education Consultant, Munich
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-circle absolute -top-56 left-0 -z-10">
            <img src={ellipse8} alt="bg-circle" class=" w-full" />
          </div>

          {!open && (
            <div
              id="gradient"
              className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-white to-transparent"
            />
          )}
        </div>

        <div
          id="btn-container"
          className={`relative flex justify-center transition-all duration-500 ${
            open ? "-bottom-20" : "bottom-0"
          }`}
        >
          <button
            id="toggleBtn"
            onClick={toggleTestimonials}
            className="bg-[#8cdd00] rounded-full px-5 py-3 font-medium text-black border-0 outline-none font-paragraph-font"
          >
            {open ? "See less" : "See more"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
