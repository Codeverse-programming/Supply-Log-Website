// eslint-disable-next-line no-unused-vars
import React from 'react'

function Process() {
  return (
     <section class="the-process">
        <div class="padding-container pt-10 pb-5">
            <div class="heading text-center px-3">
                <small class="font-sub-heading-font text-gray-400 block pb-5">HOW IT WORKS</small>
                <h1 class=" font-heading-font text-3xl md:text-5xl xl:text-6xl pb-3 font-medium">SupplyLog: <span
                        class=" text-[#a4a7ae]">The
                        Process</span>
                </h1>
                <p class=" font-paragraph-font text-[#535862]">A structured, end-to-end workflow that connects
                    procurement, operations, and finance into a single controlled <br class=" hidden xl:block" /> system.
                </p>
            </div>

            <div class="card-container mt-10 max-w-360 mx-auto px-6">
                <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-5">
                    <div class="process-card bg-lime-100 rounded-2xl p-5">
                        <h1 class=" font-sub-heading-font text-4xl text-[#717680]">01.</h1>

                        <div class="sub-text mt-36">
                            <h3 class=" font-heading-font text-[#416600]">Demand & Sourcing</h3>
                            <p class=" text-[#a4a7ae] font-paragraph-font">Operational needs are defined, suppliers are
                                engaged, and quotes are evaluated to identify the best commercial option.</p>
                        </div>
                    </div>
                    <div class="process-card bg-lime-100 rounded-2xl p-5">
                        <h1 class=" font-sub-heading-font text-4xl text-[#717680]">02.</h1>

                        <div class="sub-text mt-36">
                            <h3 class=" font-heading-font text-[#416600]">Order Confirmation</h3>
                            <p class=" text-[#a4a7ae] font-paragraph-font">Approved suppliers are selected <br
                                    class=" hidden xl:block" /> and purchase orders
                                are issued, <br class=" hidden xl:block" /> locking in pricing, terms, and <br
                                    class=" hidden xl:block" /> delivery commitments.</p>
                        </div>
                    </div>
                    <div class="process-card bg-lime-100 rounded-2xl p-5">
                        <h1 class=" font-sub-heading-font text-4xl text-[#717680]">03.</h1>

                        <div class="sub-text mt-36">
                            <h3 class=" font-heading-font text-[#416600]">Fulfilment & Quality Control</h3>
                            <p class=" text-[#a4a7ae] font-paragraph-font">Goods are received and inspected <br
                                    class=" hidden xl:block" /> before being
                                allocated and <br class=" hidden xl:block" /> dispatched through controlled <br
                                    class=" hidden xl:block" /> logistics workflows.</p>
                        </div>
                    </div>
                    <div class="process-card bg-lime-100 rounded-2xl p-5">
                        <h1 class=" font-sub-heading-font text-4xl text-[#717680]">04.</h1>

                        <div class="sub-text mt-36">
                            <h3 class=" font-heading-font text-[#416600]">Financial Settlement</h3>
                            <p class=" text-[#a4a7ae] font-paragraph-font">Invoices and financial records are <br
                                    class=" hidden xl:block" /> generated only
                                after operational <br class=" hidden xl:block" /> validation, ensuring accuracy, <br
                                    class=" hidden xl:block" /> traceability, and compliance.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Process