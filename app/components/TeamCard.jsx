"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
const TeamCard = ({ name, role, image, description }) => {
  const [expanded, setExpanded] = useState(false);

  // Short description (pehle 200 characters for example)
  const shortDesc =
    description.length > 200 ? description.slice(0, 200) + "..." : description;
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
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
  };
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="overflow-hidden bg2 p-[3px] rounded-[20px]">
        <div className="bg-cream-1100 rounded-[20px] py-10 flex flex-col items-center text-left">
          <div className="relative z-[5]">
            {/* Name & Role */}
            <motion.h3
              className="xl:text-[40px] text-3xl text-center font-medium xl:leading-[37px] -tracking-[1.2px] text-black-1200"
              variants={fadeInUp}
            >
              {name}
            </motion.h3>
            <motion.p
              className="text-lg text-center font-medium leading-[1] pt-2.5 pb-[30px] -tracking-[0.54px] text-black-1200 whitespace-pre-line"
              variants={fadeInUp}
            >
              {role}
            </motion.p>

            <div className="2xl:px-[62px] px-5 xl:px-[50px]">
              {/* Image */}
              <motion.div
                className="w-full h-[301px] sm:h-[448px] md:h-[272px] relative rounded-[12px] overflow-hidden"
                variants={fadeInUp}
              >
                <Image src={image} alt={name} fill className="object-cover" />
              </motion.div>

              {/* Description */}
              <motion.p
                className="xl:text-lg text-base font-normal text-black-1100 py-[30px] leading-[25px]"
                variants={fadeInUp}
              >
                {expanded ? description : shortDesc}
              </motion.p>

              {/* Read more / Show less */}
              {description.length > 200 && (
                <motion.div variants={fadeInUp}>
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="text-lg cursor-pointer text-grey-1200 inline-flex items-center font-normal leading-[25px]"
                  >
                    {expanded ? "Show less" : "Read more"}
                    <span
                      className={`ml-1 transform transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    >
                      <img src="/images/down-arw-small.svg" alt="" />
                    </span>
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TeamCard;
