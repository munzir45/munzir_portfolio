"use client";

import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const ProjectsSection = ({ projectsData }) => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  if (!projectsData || projectsData.length === 0) {
    return (
      <section className="text-center py-20">
        <h2 className="text-white text-2xl">No Projects Found.</h2>
      </section>
    );
  }

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects" className="py-12">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>

      <div className="text-white flex flex-row flex-wrap justify-center items-center gap-2 py-6">
        <ProjectTag onClick={handleTagChange} name="All" isSelected={tag === "All"} />
        <ProjectTag onClick={handleTagChange} name="Web" isSelected={tag === "Web"} />
        <ProjectTag onClick={handleTagChange} name="Mobile" isSelected={tag === "Mobile"} />
        <ProjectTag onClick={handleTagChange} name="ML & AI" isSelected={tag === "ML & AI"} />
        <ProjectTag onClick={handleTagChange} name="DepOps" isSelected={tag === "DepOps"} />
        <ProjectTag onClick={handleTagChange} name="Shopify" isSelected={tag === "Shopify"} />
        <ProjectTag onClick={handleTagChange} name="Wordpress" isSelected={tag === "Wordpress"} />
        <ProjectTag onClick={handleTagChange} name="Others" isSelected={tag === "Others"} />
      </div>

      {/* HORIZONTAL SCROLL CONTAINER */}
      <ul ref={ref} className="flex flex-nowrap overflow-x-auto gap-8 md:gap-12 py-8 px-4 md:px-8">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={project.id || index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.2 }}
            // Set a fixed width and prevent shrinking for horizontal scroll
            className="flex-shrink-0 w-full sm:w-[400px]"
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              clientUrl={project.clientUrl}
              serverUrl={project.serverUrl}
              caseStudy={project.caseStudy}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;