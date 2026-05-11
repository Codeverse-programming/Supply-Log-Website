/* eslint-disable no-unused-vars */
import React from "react";
import features from "../../assets/images/features-img.png";
import quality from "../../assets/images/quality-img.png";
import logistics from "../../assets/images/logistics.png";
import finance from "../../assets/images/finance.png";
import integration from "../../assets/images/integration.png";
import { Link } from "react-router-dom";


function SupplyFeature() {
  return (
     <section class="features">
        <div class="padding-container pt-36 pb-28">
            <div class="heading text-center px-3">
                <small class="font-sub-heading-font text-gray-400 block pb-5">FEATURES</small>
                <h1 class=" font-heading-font text-2xl md:text-4xl xl:text-6xl pb-3 font-medium">Built for Structured <span
                        class=" text-[#a4a7ae]">Supply Chain <br class=" hidden xl:block" /> Operations</span>
                </h1>
                <p class=" font-paragraph-font text-[#535862]">Modular capabilities designed to manage procurement,
                    operations, and finance within a single controlled system.
                </p>
            </div>

            <div class="mt-24 max-w-360 mx-auto px-6">
                <div class="grid-container grid grid-cols-12 gap-7 items-center justify-center">
                    <div class="features-img col-span-12 md:col-span-6">
                        <img src={features} alt="" />
                    </div>
                    <div class="features-text col-span-12 md:col-span-6">
                        <small
                            class="font-sub-heading-font text-gray-400 block pb-5 tracking-widest">PROCUREMENT</small>
                        <h1 class=" font-heading-font text-3xl pb-3 font-medium">Structured Supplier Sourcing & <br
                                class=" hidden xl:block" /> Ordering
                        </h1>
                        <p class=" font-paragraph-font text-[#535862] py-3">Create and manage RFQs, evaluate supplier
                            quotes,
                            and
                            issue purchase <br class=" hidden xl:block" /> orders within a controlled workflow. Pricing,
                            terms, and supplier <br class=" hidden xl:block" /> commitments
                            are
                            locked at approval, ensuring consistent and traceable <br class=" hidden lg:block" />
                            procurement decisions.
                        </p>
                        <Link to="/">
                            <button
                                class=" bg-[#8cdd00] rounded-full px-5 py-3 font-medium text-black border-0 outline-none font-paragraph-font">View
                                Workflow <i class="fa-solid fa-greater-than font-light text-xs"></i></button>
                        </Link>
                    </div>
                </div>

                <div class="grid-container grid grid-cols-12 gap-7 items-center justify-center mt-24">
                    <div class="features-text col-span-12 md:col-span-6 order-2 md:order-1">
                        <small class="font-sub-heading-font text-gray-400 block pb-5 tracking-widest">QUALITY
                            CONTROL</small>
                        <h1 class=" font-heading-font text-3xl pb-3 font-medium">Mandatory Inspection Before Use</h1>
                        <p class=" font-paragraph-font text-[#535862] py-3">All received goods pass through enforced
                            quality checks before entering <br class=" hidden xl:block" /> inventory. Inspection outcomes
                            are recorded with
                            evidence,
                            preventing <br class=" hidden xl:block" /> non-compliant stock from progressing into
                            fulfilment or financial <br class=" hidden xl:block" />
                            workflows.
                        </p>
                        <Link to="/">
                            <button
                                class=" bg-[#8cdd00] rounded-full px-5 py-3 font-medium text-black border-0 outline-none font-paragraph-font">View
                                Workflow <i class="fa-solid fa-greater-than font-light text-xs"></i></button>
                        </Link>
                    </div>

                    <div class="features-img col-span-12 md:col-span-6 order-1 md:order-2">
                        <img src={quality} alt="" />
                    </div>
                </div>

                <div class="grid-container grid grid-cols-12 gap-7 items-center justify-center mt-24">

                    <div class="features-img col-span-12 md:col-span-6">
                        <img src={logistics} alt="" />
                    </div>
                    <div class="features-text col-span-12 md:col-span-6">
                        <small class="font-sub-heading-font text-gray-400 block pb-5 tracking-widest">LOGISTICS</small>
                        <h1 class=" font-heading-font text-3xl pb-3 font-medium">Logistics & Delivery Execution</h1>
                        <p class=" font-paragraph-font text-[#535862] py-3">Create and manage RFQs, evaluate supplier
                            quotes, and issue purchase <br class=" hidden xl:block" /> orders within a controlled
                            workflow. Pricing, terms, and supplier <br class=" hidden xl:block" />
                            commitments are locked at approval, ensuring consistent and traceable <br
                                class=" hidden xl:block" /> procurement decisions.
                        </p>
                        <Link to="/">
                            <button
                                class=" bg-[#8cdd00] rounded-full px-5 py-3 font-medium text-black border-0 outline-none font-paragraph-font">Track
                                shipment flow <i class="fa-solid fa-greater-than font-light text-xs"></i></button>
                        </Link>
                    </div>
                </div>


                <div class="grid-container grid grid-cols-12 gap-7 items-center justify-center mt-24">

                    <div class="features-text col-span-12 md:col-span-6 order-2 md:order-1">
                        <small class="font-sub-heading-font text-gray-400 block pb-5 tracking-widest">FINANCE</small>
                        <h1 class=" font-heading-font text-3xl pb-3 font-medium">Financial Actions Tied to Operations
                        </h1>
                        <p class=" font-paragraph-font text-[#535862] py-3">Invoices, adjustments, and settlements are
                            generated only after <br class=" hidden xl:block" /> operational validation. This ensures
                            financial records are accurate, <br class=" hidden xl:block" />
                            traceable, and aligned with completed procurement, inventory, and <br
                                class=" hidden xl:block" /> delivery events.
                        </p>
                        <Link to="/">
                            <button
                                class=" bg-[#8cdd00] rounded-full px-5 py-3 font-medium text-black border-0 outline-none font-paragraph-font">See
                                Financial Workflow <i class="fa-solid fa-greater-than font-light text-xs"></i></button>
                        </Link>
                    </div>

                    <div class="features-img col-span-12 md:col-span-6 order-1 md:order-2">
                        <img src={finance} alt="" />
                    </div>
                </div>


                <div class="grid-container grid grid-cols-12 gap-7 items-center justify-center mt-24">


                    <div class="features-img col-span-12 md:col-span-6">
                        <img src={integration} alt="" />
                    </div>

                    <div class="features-text col-span-12 md:col-span-6">
                        <small
                            class="font-sub-heading-font text-gray-400 block pb-5 tracking-widest">INTEGRATION</small>
                        <h1 class=" font-heading-font text-3xl pb-3 font-medium">Connect Your Existing Systems
                        </h1>
                        <p class=" font-paragraph-font text-[#535862] py-3">Integrate SupplyLog with ERP, accounting,
                            warehouse, and finance <br class=" hidden xl:block" /> platforms to keep data synchronized
                            across your operational ecosystem <br class=" hidden xl:block" />
                            without disrupting existing workflows.
                        </p>
                        <Link to="/">
                            <button
                                class=" bg-[#8cdd00] rounded-full px-5 py-3 font-medium text-black border-0 outline-none font-paragraph-font">Track
                                shipment flow <i class="fa-solid fa-greater-than font-light text-xs"></i></button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}

export default SupplyFeature;
