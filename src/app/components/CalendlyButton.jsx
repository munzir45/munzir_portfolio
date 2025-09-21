"use client";
import React, { useEffect } from "react";

const CalBookingButton = () => {
  useEffect(() => {
    // Load Cal.com embed script
    const script = document.createElement("script");
    script.src = "https://cal.com/embed/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="p-6">
      <button
        className="px-6 py-3 w-full sm:w-fit rounded-full mr-4 bg-gradient-to-br from-primary-500 to-secondary-500 hover:bg-slate-200 text-white"
        data-cal-link="munzir-hossain/30min"
        data-cal-config='{"layout":"modal"}'
      >
       🚀 Book a 1:1 Meeting
      </button>
    </div>
  );
};

export default CalBookingButton;
