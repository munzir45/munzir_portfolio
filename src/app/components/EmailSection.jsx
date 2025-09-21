"use client";
import React, { useState } from "react";
import GithubIcon from "../../../public/github-icon.svg";
import LinkedinIcon from "../../../public/linkedin-icon.svg";
import FacebookIcon from "../../../public/facebook.png";
import Link from "next/link";
import Image from "next/image";
import { sendGAEvent } from '@next/third-parties/google';
import CalBookingButton from "./CalendlyButton";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      name:e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };
    console.log(data);
    try {
      const response = await fetch("https://myportfolio-lyart-five.vercel.app/", {
        method: "POST", // or 'PUT'
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
  
      const result = await response.json();
            if (result && result.id) {
              setEmailSubmitted(true) 
            } else {
                alert("Apologies! Please try again.");
            }
    } catch (error) {
      console.error("Error:", error);
    }
}
  return (
    <section
      id="contact"
      className="grid md:grid-cols-2 my-12 md:my-12 py-24 gap-4 relative"
    >
      <div className="">
        <h5 className="text-xl font-bold text-white my-2">
          Let&apos;s Connect!
        </h5>
         
          <CalBookingButton/>
        
        <p className="text-[#ADB7BE] mb-4 max-w-md">
          {" "}
          Whether you need a full-stack developer or just want to brainstorm an
          idea, I’m here. Drop me a message and I’ll reply within 24 hours
        </p>
        <br/>
        <p className="text-[#ADB7BE] mb-4 max-w-md">
          You can also reach me via social media:
        </p>
        <div className="socials flex flex-row gap-2">
          <Link href="https://github.com/munzir45" target="_SEJ" rel="noreferrer">
            <Image src={GithubIcon} alt="Github Icon" />
          </Link>
          <Link href="https://www.linkedin.com/in/md-munzir-hossain/" target="_SEJ" rel="noreferrer">
            <Image src={LinkedinIcon} alt="Linkedin Icon" />
          </Link>
          <Link href="https://www.facebook.com/mdmunzir.hossain" target="_SEJ" rel="noreferrer">
            <Image src={FacebookIcon} height="48px" width="48px" alt="Facebook Icon" />
          </Link>
        </div>
      </div>
      <div>
        {emailSubmitted ? (
          <p className="text-green-500 text-sm mt-2">
            Email sent successfully!
          </p>
        ) : (
          <form className="flex flex-col" onSubmit={handleSubmit}>
            <div className="mb-6">
              <label
                htmlFor="name"
                className="text-white block mb-2 text-sm font-medium"
              >
                Your name
              </label>
              <input
                name="name"
                type="name"
                id="name"
                required
                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5"
                placeholder="input your name"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="text-white block mb-2 text-sm font-medium"
              >
                Your email
              </label>
              <input
                name="email"
                type="email"
                id="email"
                required
                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5"
                placeholder="munzir@mail.com"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="subject"
                className="text-white block text-sm mb-2 font-medium"
              >
                Subject
              </label>
              <input
                name="subject"
                type="text"
                id="subject"
                required
                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5"
                placeholder="Say anything"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="message"
                className="text-white block text-sm mb-2 font-medium"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5"
                placeholder="Let's talk about..."
              />
            </div>
            <button onClick={() => sendGAEvent({ event: 'buttonClicked', value: 'xyz' })}
              type="submit"
              className="bg-primary-500 hover:bg-primary-600 text-white font-medium py-2.5 px-5 rounded-lg w-full"
            > 
              Submit
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default EmailSection;
