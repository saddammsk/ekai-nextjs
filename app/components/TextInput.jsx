"use client";
import { motion } from "motion/react";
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
export default function TextInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  name,
}) {
  return (
    <motion.div
      className="flex flex-col w-full"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div variants={fadeInUp}>
        {label && (
          <label
            htmlFor={name}
            className="xl:text-[30px] md:text-2xl text-xl xl:leading-7 font-medium -tracking-[0.9px] block pb-5 xl:pb-[30px] text-black-1200"
          >
            {label}
          </label>
        )}
      </motion.div>
      <motion.div variants={fadeInUp}>
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className="w-full px-5 h-16 border border-black-1200 rounded-[20px] text-black-1200 placeholder:text-grey-1300 text-base font-norma font-instrument-serif focus:outline-none focus:ring-0 transition"
        />
      </motion.div>
    </motion.div>
  );
}
