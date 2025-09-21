"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { sendGAEvent } from "@next/third-parties/google";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Link from "next/link";
import { getCalApi } from "@calcom/embed-react";

const HeroSection = () => {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <section className="lg:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-8 place-self-center text-center sm:text-left justify-self-start"
        >
          <h1 className="text-white mb-4 text-4xl sm:text-5xl lg:text-[5rem] lg:leading-normal font-extrabold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-600">
              Hello, I&apos;m{" "}
            </span>
            <br />
            <TypeAnimation
              sequence={[
                "Munzir Hossain",
                1000,
                "Web Developer",
                1000,
                "App Developer",
                1000,
                "Digital Marketer",
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </h1>
          <p className="text-[#ADB7BE] text-base sm:text-lg mb-6 lg:text-lg"></p>
          <div>
            <button
              data-cal-namespace="30min"
              data-cal-link="munzir-hossain/30min"
              data-cal-config='{"layout":"month_view"}'
              onClick={() =>
                sendGAEvent({ event: "buttonClicked", value: "cal.com-1on1" })
              }
              className="px-6 py-3 w-full sm:w-fit rounded-full mr-4 bg-gradient-to-br from-primary-500 to-secondary-500 hover:bg-slate-200 text-white"
            >
              🚀 Book a Free Strategy Call
            </button>

            <Link
              target="_SEJ"
              rel="noreferrer"
              href="https://docs.google.com/document/d/1_h20ZuUgIhYOLVesFwT_WAyzuvqo7Y8u/edit?usp=sharing&ouid=114999925214204043380&rtpof=true&sd=true"
              className="px-1 inline-block py-1 w-full sm:w-fit rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 hover:bg-slate-800 text-white mt-3"
            >
              <span className="block bg-[#121212] hover:bg-slate-800 rounded-full px-5 py-2">
                Download CV
              </span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-4 place-self-center mt-4 lg:mt-0"
        >
          <div className="relative rounded-full w-[250px] h-[250px] lg:w-[400px] lg:h-[400px] mx-auto">
            <Image
              src="/images/herome.png"
              alt="hero image"
              width={400}
              height={400}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
