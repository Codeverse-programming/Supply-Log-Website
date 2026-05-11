import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="Faq">
      <div className="padding-container py-10 pt-24 md:pt-40">
        <div class="heading text-center px-3">
          <small class="font-sub-heading-font text-gray-400 block pb-5 tracking-widest">
            FAQ
          </small>
          <h1 class=" font-heading-font text-3xl lg:text-5xl xl:text-6xl pb-3 font-medium">
            Frequently Asked Questions
          </h1>
          <p class=" font-paragraph-font text-[#535862] py-3">
            Everything you need to know about implementing, integrating, and
            scaling SupplyLog within your operations.
          </p>
        </div>
        <div className="max-w-4xl mx-auto space-y-4 p-6">
          {/* FAQ 1 */}
          <div
            className={`transition-all duration-300 ease-in-out p-6 cursor-pointer ${
              openIndex === 0
                ? "bg-[#EBF9D2] rounded-3xl"
                : "bg-[#FAFAF9] rounded-2xl"
            }`}
          >
            <div
              onClick={() => toggleFAQ(0)}
              className="flex items-center justify-between"
            >
              <h2 className="text-lg font-paragraph-font font-semibold">
                What is SupplyLog?
              </h2>

              <FaChevronDown
                className={`transition-transform duration-300 ${
                  openIndex === 0 ? "rotate-180" : ""
                }`}
              />
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 0 ? "max-h-40 mt-4" : "max-h-0"
              }`}
            >
              <p class="mb-2 font-paragraph-font text-[#717680] leading-relaxed">
                SupplyLog is a cutting-edge supply chain management platform
                designed to optimize your operations. It offers tools for
                real-time tracking, predictive analytics, and automated
                workflows, ensuring efficiency and transparency across your
                entire supply network. Available on desktop and mobile,
                SupplyLog empowers businesses to streamline processes and make
                data-driven decisions effortlessly.
              </p>
            </div>
          </div>

          {/* FAQ 2 */}
          <div
            className={`transition-all duration-300 ease-in-out p-6 cursor-pointer ${
              openIndex === 1
                ? "bg-[#EBF9D2] rounded-3xl"
                : "bg-[#FAFAF9] rounded-2xl"
            }`}
          >
            <div
              onClick={() => toggleFAQ(1)}
              className="flex items-center justify-between"
            >
              <h2 className="text-lg font-paragraph-font font-semibold">
                How does SupplyLog ensure data security?
              </h2>

              <FaChevronDown
                className={`transition-transform duration-300 ${
                  openIndex === 1 ? "rotate-180" : ""
                }`}
              />
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 1 ? "max-h-40 mt-4" : "max-h-0"
              }`}
            >
              <p class="mb-2 font-paragraph-font text-[#717680] leading-relaxed">
                SupplyLog employs industry-standard encryption protocols and
                security measures to protect your data at all times. Our
                platform is designed with compliance and data integrity as top
                priorities, ensuring that your sensitive information remains
                secure and accessible only to authorized users.
              </p>
            </div>
          </div>

          {/* FAQ 3 */}
          <div
            className={`transition-all duration-300 ease-in-out p-6 cursor-pointer ${
              openIndex === 2
                ? "bg-[#EBF9D2] rounded-3xl"
                : "bg-[#FAFAF9] rounded-2xl"
            }`}
          >
            <div
              onClick={() => toggleFAQ(2)}
              className="flex items-center justify-between"
            >
              <h2 className="text-lg font-paragraph-font font-semibold">
                Can SupplyLog integrate with my existing systems?
              </h2>

              <FaChevronDown
                className={`transition-transform duration-300 ${
                  openIndex === 2 ? "rotate-180" : ""
                }`}
              />
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 2 ? "max-h-40 mt-4" : "max-h-0"
              }`}
            >
              <p class="mb-2 font-paragraph-font text-[#717680] leading-relaxed">
                SupplyLog employs industry-standard encryption protocols and
                security measures to protect your data at all times. Our
                platform is designed with compliance and data integrity as top
                priorities, ensuring that your sensitive information remains
                secure and accessible only to authorized users.
              </p>
            </div>
          </div>

          {/* FAQ 4 */}
          <div
            className={`transition-all duration-300 ease-in-out p-6 cursor-pointer ${
              openIndex === 3
                ? "bg-[#EBF9D2] rounded-3xl"
                : "bg-[#FAFAF9] rounded-2xl"
            }`}
          >
            <div
              onClick={() => toggleFAQ(3)}
              className="flex items-center justify-between"
            >
              <h2 className="text-lg font-paragraph-font font-semibold">
                What kind of support does SupplyLog offer?
              </h2>

              <FaChevronDown
                className={`transition-transform duration-300 ${
                  openIndex === 3 ? "rotate-180" : ""
                }`}
              />
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 3 ? "max-h-40 mt-4" : "max-h-0"
              }`}
            >
              <p class="mb-2 font-paragraph-font text-[#717680] leading-relaxed">
                SupplyLog employs industry-standard encryption protocols and
                security measures to protect your data at all times. Our
                platform is designed with compliance and data integrity as top
                priorities, ensuring that your sensitive information remains
                secure and accessible only to authorized users.
              </p>
            </div>
          </div>

          {/* FAQ 5 */}
          <div
            className={`transition-all duration-300 ease-in-out p-6 cursor-pointer ${
              openIndex === 4
                ? "bg-[#EBF9D2] rounded-3xl"
                : "bg-[#FAFAF9] rounded-2xl"
            }`}
          >
            <div
              onClick={() => toggleFAQ(4)}
              className="flex items-center justify-between"
            >
              <h2 className="text-lg font-paragraph-font font-semibold">
                Is SupplyLog suitable for small businesses?
              </h2>

              <FaChevronDown
                className={`transition-transform duration-300 ${
                  openIndex === 4 ? "rotate-180" : ""
                }`}
              />
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 4 ? "max-h-40 mt-4" : "max-h-0"
              }`}
            >
              <p class="mb-2 font-paragraph-font text-[#717680] leading-relaxed">
                SupplyLog employs industry-standard encryption protocols and
                security measures to protect your data at all times. Our
                platform is designed with compliance and data integrity as top
                priorities, ensuring that your sensitive information remains
                secure and accessible only to authorized users.
              </p>
            </div>
          </div>

          {/* FAQ 6 */}
          <div
            className={`transition-all duration-300 ease-in-out p-6 cursor-pointer ${
              openIndex === 5
                ? "bg-[#EBF9D2] rounded-3xl"
                : "bg-[#FAFAF9] rounded-2xl"
            }`}
          >
            <div
              onClick={() => toggleFAQ(5)}
              className="flex items-center justify-between"
            >
              <h2 className="text-lg font-paragraph-font font-semibold">
                How can I request a demo of SupplyLog?
              </h2>

              <FaChevronDown
                className={`transition-transform duration-300 ${
                  openIndex === 5 ? "rotate-180" : ""
                }`}
              />
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === 5 ? "max-h-40 mt-4" : "max-h-0"
              }`}
            >
              <p class="mb-2 font-paragraph-font text-[#717680] leading-relaxed">
                SupplyLog employs industry-standard encryption protocols and
                security measures to protect your data at all times. Our
                platform is designed with compliance and data integrity as top
                priorities, ensuring that your sensitive information remains
                secure and accessible only to authorized users.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
