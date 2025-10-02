"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { useRef } from "react";

export default function MySwiper() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="w-full relative">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={40}
        slidesPerView={2.5}
        loop={true}
        className="!pl-14"
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        breakpoints={{
          // when window width is >= 320px
          320: {
            slidesPerView: 1.2,
            spaceBetween: 20,
          },
          // when window width is >= 480px
          768: {
            slidesPerView: 2.2,
            spaceBetween: 30,
          },
          // when window width is >= 640px
          992: {
            slidesPerView: 2.5,
            spaceBetween: 40,
          },
        }}
      >
        <SwiperSlide className="!h-auto">
          <div className="bg-cream-1100 p-10 h-full rounded-[20px]">
            <h4 className="xl:text-[40px] text-3xl text-center text-black-1200 font-medium leading-[37px] pb-5 xl:pb-[30px] -tracking-[1.2px]">
              <span>1.</span> Connect
            </h4>
            <p className="text-lg font-normal text-black-1100 leading-[25px]">
              Ekai connects with your data platforms and automatically builds
              logical models for whatever your analytics use case might be.
            </p>
          </div>
        </SwiperSlide>

        <SwiperSlide className="!h-auto">
          <div className="bg-cream-1100 p-10 h-full rounded-[20px]">
            <h4 className="xl:text-[40px] text-3xl text-center text-black-1200 font-medium leading-[37px] pb-5 xl:pb-[30px] -tracking-[1.2px]">
              <span>2.</span> Process
            </h4>
            <p className="text-lg font-normal text-black-1100 leading-[25px]">
              Once you’ve provided your requirements via our conversational chat
              interface, our platform automatically maps how all your data
              relates, learning and defining your business context so everyone
              can understand it.
            </p>
          </div>
        </SwiperSlide>

        <SwiperSlide className="!h-auto">
          <div className="bg-cream-1100 p-10 h-full rounded-[20px]">
            <h4 className="xl:text-[40px] text-3xl text-center text-black-1200 font-medium leading-[37px] pb-5 xl:pb-[30px] -tracking-[1.2px]">
              <span>3.</span> Generate
            </h4>
            <p className="text-lg font-normal text-black-1100 leading-[25px]">
              Ekai automatically builds the data model's code and technical
              documentation, including fact and dimension tables, and populates
              a business glossary with documented business concepts and metrics.
            </p>
          </div>
        </SwiperSlide>
      </Swiper>
      <button
        ref={prevRef}
        className="absolute left-6 top-1/2 -translate-y-1/2 cursor-pointer  z-10"
      >
        <img src="images/arw-left.svg" alt="" />
      </button>
      <button
        ref={nextRef}
        className="absolute right-8 top-1/2 -translate-y-1/2 cursor-pointer z-10"
      >
        <img src="images/arw-right.svg" alt="" />
      </button>
    </div>
  );
}
