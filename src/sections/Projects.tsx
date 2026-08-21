"use client";

import { useState } from "react";

import Container from "../layouts/Container";
import ProjectCard from "../components/ui/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  const [showMore, setShowMore] = useState(false);

  const visibleProjects = showMore
    ? projects
    : projects.slice(0, 1);

  return (
    <section
      id="projects"
      className="
        py-28
        bg-[var(--background)]
        transition-colors
        duration-300
      "
    >
      <Container>

        {/* =====================================================
            SECTION HEADER
        ===================================================== */}

        <div
          style={{
            marginBottom: "40px",
          }}
        >

          <h2
            className="
              text-3xl
              font-bold
              tracking-tight
              text-[var(--foreground)]
              transition-colors
              duration-300
            "
          >
            Featured Projects
          </h2>

          <p
            className="
              mt-5
              max-w-none
              whitespace-nowrap
              text-lg
              leading-8
              text-[var(--text-secondary)]
              transition-colors
              duration-300
            "
          >
            A selection of software engineering projects demonstrating
            practical problem solving, application development and
            experience across modern technologies.
          </p>

        </div>


        {/* =====================================================
            PROJECTS
        ===================================================== */}

        <div
          className="
            flex
            flex-col
            items-center
            gap-16
          "
        >
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>


        {/* =====================================================
            LOAD MORE / SHOW LESS
        ===================================================== */}

        {projects.length > 1 && (

          <div
            className="
              flex
              justify-center
            "
            style={{
              marginTop: "60px",
            }}
          >
            <button
              type="button"
              onClick={() => setShowMore((current) => !current)}
              className="
                inline-flex
                min-w-[220px]
                items-center
                justify-center
                rounded-xl
                bg-[var(--primary)]
                px-10
                py-4
                text-base
                font-semibold
                text-white
                shadow-lg
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
                focus:outline-none
                focus:ring-2
                focus:ring-[var(--primary)]
                focus:ring-offset-2
              "
            >
              {showMore ? "Show Less" : "Load More Projects"}
            </button>
          </div>

        )}

      </Container>
    </section>
  );
}