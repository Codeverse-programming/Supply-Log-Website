/* eslint-disable no-unused-vars */
import React from 'react'
import supply from "../../assets/images/supply-bg.png"
import supply2 from "../../assets/images/supply-bg2.png"
import supply3 from "../../assets/images/supply-bg3.png"
import { Link } from "react-router-dom";


function GetStarted() {
  return (
   <section class="get-started">
        <div class="padding-container mt-8 max-w-360 mx-auto px-6 py-20">
            <div class="w-full bg-[#345200] p-5 md:p-14 rounded-[50px] relative oneIndex">
                <div class="flex justify-center text-center md:text-left md:justify-between items-center flex-col lg:flex-row">
                    <div class="heading text-white">
                        <small class="font-sub-heading-font font-medium md:font-light block pb-5 tracking-widest">GET
                            STARTED</small>
                        <h1 class=" font-heading-font text-3xl md:text-4xl pb-1 font-medium text-bg3">Bring Structure
                            Back to <br class=" md:hidden" /> Your
                            Supply
                            Chain <br class=" md:hidden" />
                            Operations
                        </h1>
                        <p class=" font-paragraph-font py-1 pb-3 leading-relaxed text-xs md:text-sm">Unify procurement, inventory,
                            logistics, and <br class=" md:hidden" />
                            finance in one controlled platform built for <br class=" md:hidden" /> operational clarity, <br class=" hidden md:block" /> traceability, <br
                                class=" md:hidden" /> and scale.
                        </p>

                    </div>
                    <div class="button">
                        <Link to="/">
                            <button
                                class=" bg-[#8cdd00] rounded-full px-8 py-4 font-medium text-black border-0 outline-none font-paragraph-font w-full">Book
                                a Demo <i class=" fa-regular fa-greater-than text-xs md:ml-3"></i></button>
                        </Link>
                    </div>
                </div>

                <div class="eclipse-bg absolute right-0 top-0 hidden backIndex md:block">
                    <img src={supply2} alt="supply" />
                </div>

                <div class="eclipse-bg absolute left-0 top-0">
                    <img src={supply} alt="supply" />
                </div>

                <div class="eclipse-bg absolute left-48 bottom-0">
                    <img src={supply3} alt="supply" />
                </div>
            </div>
        </div>
    </section>
  )
}

export default GetStarted