"use client";
import { useState } from "react";
import { motion } from "motion/react";

export default function FaqSection({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };
  return (
    <motion.div
      className="faq-section"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* FAQ List */}
      <ul className="space-y-5">
        {faqs.map((faq, i) => (
          <motion.li key={i} className="overflow-hidden" variants={fadeInUp}>
            <div className="bg1 p-[3px] rounded-[20px]">
              {/* Question */}
              <button
                onClick={() => toggleFaq(i)}
                className={`w-full flex cursor-pointer bg-white-1100 justify-between items-center p-5 xl:p-[30px] text-left xl:text-3xl text-xl leading-7 -tracking-[0.9px] font-medium text-black-1200 focus:outline-none 
                ${openIndex === i ? "rounded-t-[20px]" : "rounded-[20px]"}`}
              >
                <span className="flex-1">{faq.question}</span>
                <span
                  className={`ml-4 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <img src="/images/plus.png" alt="" />
                </span>
              </button>

              {/* Answer */}
              <div
                className={`px-[30px] pb-[30px]  bg-white-1100 text-gray-700 text-lg 
                ${
                  openIndex === i
                    ? "max-h-40 opacity-100 rounded-b-[20px]"
                    : "max-h-0 overflow-hidden hidden"
                }`}
              >
                {faq.answer}
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
