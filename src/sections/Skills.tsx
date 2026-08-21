"use client";

import {
  Monitor,
  Server,
  Cloud,
  Brain,
} from "lucide-react";

import Container from "../layouts/Container";
import { skillCategories } from "../data/skills";

const icons = {
  Monitor,
  Server,
  Cloud,
  Brain,
};

export default function Skills() {
  return (
    <section
      id="skills"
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
            marginBottom: "56px",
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
            Skills
          </h2>

          <p
            className="
              mt-4
              max-w-3xl
              text-lg
              leading-8
              text-[var(--text-secondary)]
              transition-colors
              duration-300
            "
          >
            Technologies and tools I use to design, develop and
            deliver modern software applications.
          </p>

        </div>


        {/* =====================================================
            SKILL CATEGORIES
        ===================================================== */}

        <div
          className="
            grid
            gap-8
            md:grid-cols-2
          "
        >

          {skillCategories.map((category) => {

            const Icon =
              icons[category.icon as keyof typeof icons];

            return (
              <div
                key={category.title}
                className="
                  rounded-3xl
                  border
                  border-[var(--card-border)]
                  bg-[var(--card)]
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[var(--primary)]
                  hover:shadow-xl
                "
                style={{
                  padding: "32px 40px",
                }}
              >

                {/* =================================================
                    CARD HEADER
                ================================================= */}

                <div
                  className="
                    flex
                    items-center
                    justify-center
                    gap-3
                  "
                >

                  {/* ICON */}

                  <div
                    className="
                      flex
                      h-12
                      w-12
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      bg-[var(--section)]
                      text-[var(--primary)]
                      transition-colors
                      duration-300
                    "
                  >
                    <Icon
                      size={24}
                      strokeWidth={2}
                    />
                  </div>


                  {/* TITLE */}

                  <h3
                    className="
                      text-xl
                      font-bold
                      justify-center
                      text-[var(--foreground)]
                      transition-colors
                      duration-300
                    "
                  >
                    {category.title}
                  </h3>

                </div>


                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <div
                  style={{
                    marginTop: "30px",
                    paddingLeft: "8px",
                    paddingRight: "8px",
                  }}
                >

                  <p
                    className="
                      text-left
                      text-base
                      leading-7
                      text-[var(--text-secondary)]
                      transition-colors
                      duration-300
                    "
                  >
                    {category.description}
                  </p>

                </div>


                {/* =================================================
                    TECHNOLOGIES
                ================================================= */}

                <div
                  style={{
                    marginTop: "30px",
                    paddingLeft: "10px",
                    paddingRight: "10px",
                  }}
                >

                  <div
                    className="
                      flex
                      flex-wrap
                      justify-center
                      gap-3
                    "
                  >

                    {category.skills.map((skill) => (

                     <span
                        key={skill}
                        className="
                          inline-flex
                          items-center
                          justify-center
                          whitespace-nowrap

                          rounded-full

                          border
                          border-[var(--card-border)]

                          bg-[var(--section)]

                          text-sm
                          font-semibold

                          text-[var(--foreground)]

                          shadow-sm

                          transition-all
                          duration-300

                          hover:-translate-y-1
                          hover:border-[var(--primary)]
                          hover:bg-[var(--primary)]
                          hover:text-white
                          hover:shadow-lg
                          hover:shadow-blue-500/20
                        "
                        style={{
                          minHeight: "45px",
                          padding: "8px 15px",
                          lineHeight: "20px",
                          width: "max-content",
                          boxSizing: "border-box",
                        }}
                      >
                        {skill}
                      </span>

                    ))}

                  </div>

                </div>

              </div>
            );

          })}

        </div>

      </Container>
    </section>
  );
}