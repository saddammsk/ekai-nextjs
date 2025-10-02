import React from "react";
import Link from "next/link";
const Footer = () => {
  return (
    <footer className="py-[60px]">
      <div className="max-w-[1320px] px-5 mx-auto w-full">
        <div className="flex justify-between md:flex-row flex-col md:gap-0 gap-5">
          <div>
            <Link href="#">
              <img
                src="../images/brand.png"
                className="lg:h-auto h-10"
                alt=""
              />
            </Link>
            <p className="text-lg text-black-1100 font-normal leading-[25px] pt-10 pb-5">
              Join our newsletter and stay up to date with Ekai.
            </p>
            <form>
              <div className="flex items-center gap-4 sm:flex-nowrap flex-wrap">
                <div>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full py-2 text-base text-black-1200 font-normal font-instrument-serif placeholder:text-grey-1300 border-0 border-b-2 border-solid border-black-1200 focus:ring-0 focus:outline-0"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Enter your email"
                    className="w-full py-2 text-base text-black-1200 font-normal font-instrument-serif placeholder:text-grey-1300 border-0 border-b-2 border-solid border-black-1200 focus:ring-0 focus:outline-0"
                  />
                </div>
                <Link
                  href="#"
                  className="border-2 border-solid border-black-1200 rounded-md bg-cream-1100 h-9 flex items-center justify-center text-base font-medium leading-6 font-instrument-serif px-4"
                >
                  Subscribe
                </Link>
              </div>
              <p className="text-grey-1200 font-instrument-serif text-xs font-normal leading-[18px] pt-3">
                By subscribing, you agree to our{" "}
                <Link href="#" className="text-xs underline">
                  Privacy Policy
                </Link>{" "}
                and provide consent to receive updates from our company.
              </p>
            </form>
          </div>
          <div className="flex items-end justify-between flex-col xl:max-w-full md:max-w-[310px] xl:w-auto w-full">
            <Link href="#">
              <img src="../images/indeed.svg" alt="" />
            </Link>
            <div className="text-right">
              <p className="xl:text-lg text-base text-black-1100 font-normal leading-[25px] pb-[3px]">
                ©2025 EKAI INC. All rights reserved.
              </p>
              <p className="text-lg text-grey-1300 font-normal leading-[25px]">
                Designed by{" "}
                <Link href="#" className="underline">
                  Cooth
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
