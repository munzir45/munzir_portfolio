"use client";
import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

const AchievementsSection = () => {
  const achievementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const myAchievements = [
    { title: "Years", value: "2", postfix: "+" },
    { title: "Completed Projects", value: "25", postfix: "" },
    { title: "Running Projects", value: "5", postfix: "" },
    { title: "Awards", value: "2", postfix: "" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    });
    if (achievementRef.current) {
      observer.observe(achievementRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-10 px-4">
      {/* Headline Section */}
      <h2 className="text-2xl md:text-3xl font-semibold text-white text-center mb-6 max-w-2xl">
        I build high-performance {" "} 
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-600">
          web & mobile apps
        </span>

        {" "} that convert users into customers.
      </h2>

      {/* Achievements Section */}
      <div
        ref={achievementRef}
        className="flex justify-center mx-auto text-center border-2 border-indigo-500 rounded-xl lg:w-1/2"
      >
        {myAchievements.map((item, index) => (
          <div key={index} className="px-2 lg:px-10 py-5">
            {isVisible && (
              <CountUp
                end={parseInt(item.value)}
                className="text-3xl font-bold text-white"
              />
            )}
            {isVisible && (
              <span className="text-white text-3xl">{item.postfix}</span>
            )}
            <p className="mt-1 text-white">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementsSection;
