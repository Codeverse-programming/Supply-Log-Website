import { useState, useRef } from "react";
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

function Slider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  const totalSlides = 2;

  const updateSlider = (slideIndex) => {
    sliderRef.current.style.transform = `translateX(-${slideIndex * 100}%)`;
  };

  const nextSlide = () => {
    const newSlide = (currentSlide + 1) % totalSlides;
    setCurrentSlide(newSlide);
    updateSlider(newSlide);
  };

  const prevSlide = () => {
    const newSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    setCurrentSlide(newSlide);
    updateSlider(newSlide);
  };

  return (
    <div className="overflow-hidden w-full relative">
      {/* Slider */}
      <div ref={sliderRef} className="flex transition-transform duration-500">
        <div class="min-w-full grid grid-cols-1 md:grid-cols-2 gap-5">
          <div class="border-b border-gray-200 pb-10 flex gap-6">
            <div>
              <img src={fixedIcon} alt="fixed-img" class=" w-36 md:w-fit" />
            </div>

            <div>
              <h1 class=" text-xl lg:text-3xl font-medium font-heading-font text-gray-900 mb-4">
                Spreadsheet Stock Confusion <br class=" hidden xl:block" /> Gone
              </h1>

              <p class="text-[#717680] font-paragraph-font text-sm md:text-lg leading-relaxed">
                Event-driven inventory replaces fragmented spreadsheets{" "}
                <br class=" hidden xl:block" /> with real-time stock tracking,
                controlled state changes, <br class=" hidden xl:block" /> and
                complete traceability across every movement.
              </p>
            </div>
          </div>
          <div class="border-b border-gray-200 pb-10 flex gap-6">
            <div>
              <img src={fixedIcon2} alt="fixed-img" class="w-36 md:w-fit" />
            </div>

            <div>
              <h1 class="text-xl lg:text-3xl font-medium font-heading-font text-gray-900 mb-4">
                QC and Invoicing Connected
              </h1>

              <p class="text-[#717680] font-paragraph-font text-sm md:text-lg leading-relaxed">
                Only quality-approved inventory can enter financial{" "}
                <br class=" hidden xl:block" /> workflows, ensuring rejected
                goods never trigger invoices <br class=" hidden xl:block" /> or
                billing errors.
              </p>
            </div>
          </div>
          <div class="border-b border-gray-200 pb-10 flex gap-6">
            <div>
              <img src={fixedIcon3} alt="fixed-img" class="w-36 md:w-fit" />
            </div>

            <div>
              <h1 class="text-xl lg:text-3xl font-medium font-heading-font text-gray-900 mb-4">
                Flexible Supplier Order <br class=" hidden xl:block" />{" "}
                Adjustments
              </h1>

              <p class="text-[#717680] font-paragraph-font text-sm md:text-lg leading-relaxed">
                Confirmed supplier purchase orders can now be safely{" "}
                <br class=" hidden xl:block" /> adjusted with governed
                post-confirmation changes and a <br class=" hidden xl:block" />{" "}
                full audit trail.
              </p>
            </div>
          </div>
          <div class="border-b border-gray-200 pb-10 flex gap-6">
            <div>
              <img src={fixedIcon4} alt="fixed-img" class="w-36 md:w-fit" />
            </div>

            <div>
              <h1 class="text-xl lg:text-3xl font-medium font-heading-font text-gray-900 mb-4">
                Delivery Timelines You Can <br class=" hidden xl:block" /> Trust
              </h1>

              <p class="text-[#717680] font-paragraph-font text-sm md:text-lg leading-relaxed">
                Expected dispatch and adequate arrival tracking replaces{" "}
                <br class=" hidden xl:block" /> guesswork with real shipment
                timelines, alerts, and <br class=" hidden xl:block" /> delivery
                visibility.
              </p>
            </div>
          </div>
        </div>

        <div class="min-w-full grid grid-cols-1 md:grid-cols-2 gap-5">
          <div class="border-b border-gray-200 pb-10 flex gap-6">
            <div>
              <img src={fixedIcon5} alt="fixed-img" class="w-36 md:w-fit" />
            </div>

            <div>
              <h1 class="text-xl lg:text-3xl font-medium font-heading-font text-gray-900 mb-4">
                Over-Invoicing Is Prevented by <br class=" hidden xl:block" />{" "}
                Design
              </h1>

              <p class="text-[#717680] font-paragraph-font text-sm md:text-lg leading-relaxed">
                Hard-stop financial validation blocks invoices from{" "}
                <br class=" hidden xl:block" /> exceeding approved quantities,
                eliminating overbilling and <br class=" hidden xl:block" />{" "}
                revenue leakage.
              </p>
            </div>
          </div>
          <div class="border-b border-gray-200 pb-10 flex gap-6">
            <div>
              <img src={fixedIcon6} alt="fixed-img" class="w-36 md:w-fit" />
            </div>

            <div>
              <h1 class="text-xl lg:text-3xl font-medium font-heading-font text-gray-900 mb-4">
                Precise Allocation Across <br class=" hidden xl:block" /> Every
                Job
              </h1>

              <p class="text-[#717680] font-paragraph-font text-sm md:text-lg leading-relaxed">
                Batch-level allocation with FIFO logic ensures inventory is{" "}
                <br class=" hidden xl:block" /> assigned accurately across jobs,
                reducing costly stock <br class=" hidden xl:block" />{" "}
                mismatches.
              </p>
            </div>
          </div>
          <div class="border-b border-gray-200 pb-10 flex gap-6">
            <div>
              <img src={fixedIcon7} alt="fixed-img" class="w-36 md:w-fit" />
            </div>

            <div>
              <h1 class="text-xl lg:text-3xl font-medium font-heading-font text-gray-900 mb-4">
                End-to-End Operational <br class=" hidden xl:block" />{" "}
                Visibility
              </h1>

              <p class="text-[#717680] font-paragraph-font text-sm md:text-lg leading-relaxed">
                Every job, part, supplier, PO, and stock movement is fully{" "}
                <br class=" hidden xl:block" /> linked through unified IDs for
                complete traceability across <br class=" hidden xl:block" />
                operations.
              </p>
            </div>
          </div>
          <div class="border-b border-gray-200 pb-10 flex gap-6">
            <div>
              <img src={fixedIcon8} alt="fixed-img" class="w-36 md:w-fit" />
            </div>

            <div>
              <h1 class="text-xl lg:text-3xl font-medium font-heading-font text-gray-900 mb-4">
                Complex Edge Cases No <br class=" hidden xl:block" /> Longer
                Break Workflows
              </h1>

              <p class="text-[#717680] font-paragraph-font text-sm md:text-lg leading-relaxed">
                SupplyLog handles operational exceptions through{" "}
                <br class=" hidden xl:block" />
                controlled validations, preventing edge-case failures{" "}
                <br class=" hidden xl:block" /> from disrupting real business
                processes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div class="flex justify-center gap-4 mt-12">
        <button
          id="prev"
          onClick={prevSlide}
          class="w-12 h-12 text-center rounded-full bg-lime-100 hover:bg-lime-200 transition"
        >
          <PiLessThanLight className=" text-3xl text-center mx-auto" />
        </button>

        <button
          id="next"
          onClick={nextSlide}
          class="w-12 h-12 rounded-full bg-lime-100 hover:bg-lime-200 transition"
        >
          <PiGreaterThanLight className=" text-3xl text-center mx-auto" />
        </button>
      </div>
      {/* <button
        id="prev"
        onClick={prevSlide}
        className="absolute left-2 top-1/2 bg-black text-white px-4 py-2"
      >
        Prev
      </button>

      <button
        id="next"
        onClick={nextSlide}
        className="absolute right-2 top-1/2 bg-black text-white px-4 py-2"
      >
        Next
      </button> */}
    </div>
  );
}

export default Slider;
