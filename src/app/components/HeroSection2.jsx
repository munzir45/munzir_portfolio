import React from "react";

export default function HeroSection2() {
  return (
    <section class="bg-primary text-white py-20 px-6 md:px-20">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-4xl md:text-5xl font-bold leading-tight mb-4">
          I build high-performance web & mobile apps that convert users into
          customers.
        </h1>
        <p class="text-lg md:text-xl text-gray-300 mb-8">
          Full-stack developer | Growth-focused digital strategist
        </p>
        <div class="flex justify-center gap-4">
          <a
            href="#contact"
            class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            Book a Free Strategy Call
          </a>
          <a
            href="/Munzir-CV.pdf"
            class="border border-white text-white font-semibold py-3 px-6 rounded-lg hover:bg-white hover:text-gray-900 transition"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
