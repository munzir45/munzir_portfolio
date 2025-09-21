"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";
import Marquee from "react-fast-marquee";

const TAB_DATA = [
  {
    title: "Expert",
    id: "expert",
    content: (
      <ul className="list-disc pl-2">
        <li>Javascript || Typescript</li>
        <li>NextJS || ReactJS</li>
        <li>Tailwind || Bootstrap</li>
        <li>RestAPI || GraphQL</li>
        <li>NodeJS/ExpressJS || Next/Server</li>
        <li>MongoDB || PostgreSQL || MySQL</li>
        <li>Mongoose || Prisma</li>
        <li>CI/CD || Docker</li>
      </ul>
    ),
  },
  {
    title: "Intermediate",
    id: "intermediate",
    content: (
      <ul className="list-disc pl-2">
        <li>Python</li>
        <li>FastAPI</li>
        <li>Django Rest Framework</li>
        <li>Golang</li>
      </ul>
    ),
  },
  {
    title: "Marketing",
    id: "marketing",
    content: (
      <ul className="list-disc pl-2">
        <li>Marketing, Branding & Sales</li>
        <li>Facebook Ads</li>
        <li>Google Ads</li>
        <li>Web Analytics & Server Side Tracking</li>
        <li>Copywriting</li>
        <li>SEO</li>
        <li>Sales Funnel</li>
        <li>LinkedIn Marketing</li>
        <li>Email Marketing</li>
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc pl-2">
        <li>
          <a
            href="https://web.programming-hero.com/home"
            target="_blank"
            className="text-blue-500"
          >
            Full Stack Web Development(Level-1)
          </a>
        </li>
        <li>
          <a
            href="https://web.programming-hero.com/home/level2"
            target="_blank"
            className="text-blue-500"
          >
            Full Stack Web Development(Level-2)
          </a>
        </li>
        <li>
          <a
            href="https://ostad.app/course/digital-marketing"
            target="_blank"
            className="text-blue-500"
          >
            Full Stack Digital Marketing
          </a>
        </li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("expert");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  const currentTab = TAB_DATA.find((t) => t.id === tab);

  return (
    <section className="text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <div className="relative rounded-full w-[250px] h-[250px] lg:w-[400px] lg:h-[400px] mx-auto">
          <Image
            src="/images/aboutus.png"
            alt="hero image"
            width={400}
            height={400}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          />
        </div>

        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-white mb-4 text-center lg:text-left">
            About Me
          </h2>
          <p className="text-base lg:text-lg">
            I’m a full-stack developer with a passion for building scalable,
            user-centric applications. Since 2023, I’ve completed 25+ projects
            across web, mobile, and AI. I specialize in the MERN stack and
            thrive on solving real-world problems with clean code and creative
            thinking. Whether it’s a hospital app or an e-commerce platform, I
            bring speed, precision, and creativity to every line of code. I’m
            also a team player and I’m excited to work with others to create
            amazing applications.
          </p>
          <div className="flex flex-row justify-start mt-8">
            {TAB_DATA.map((t) => (
              <TabButton
                key={t.id}
                selectTab={() => handleTabChange(t.id)}
                active={tab === t.id}
              >
                {t.title}
              </TabButton>
            ))}
          </div>
          <div className="mt-8">
            {currentTab ? currentTab.content : <p>No content available.</p>}
          </div>
        </div>
      </div>

      <div>
        <Marquee>
          {[...Array(30)].map((_, i) => (
            <Image
              key={i}
              src={`/images/projects/${i + 1}.png`}
              height={80}
              width={120}
              alt={`project ${i + 1}`}
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default AboutSection;
