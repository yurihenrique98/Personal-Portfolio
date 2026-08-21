import {
  GraduationCap,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

import Container from "../layouts/Container";
import { timeline } from "../data/timeline";

const icons = [
  Code2,
  BriefcaseBusiness,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
];

export default function Timeline() {
  return (
    <section
      id="journey"
      className="
        bg-[var(--background)]
        py-28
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
            marginBottom: "64px",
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
            Journey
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
            A look at my journey from early technical experience
            to software development.
          </p>

        </div>


        {/* =====================================================
            TIMELINE
        ===================================================== */}

        <div className="relative">

          {/* CENTRAL LINE */}

          <div
            className="
              absolute
              left-6
              top-0
              bottom-0
              hidden
              w-px
              bg-[var(--card-border)]
              md:left-1/2
              md:block
            "
          />


          <div className="space-y-12">

            {timeline.map((item, index) => {

              const Icon = icons[index % icons.length];

              const isEven = index % 2 === 0;

              return (
                <div
                  key={`${item.year}-${item.title}`}
                  className="
                    relative
                    grid
                    md:grid-cols-2
                    md:gap-16
                  "
                >

                  {/* =================================================
                      TIMELINE CARD
                  ================================================= */}

                  <div
                    className={`
                      ${
                        isEven
                          ? "md:col-start-1 md:text-right"
                          : "md:col-start-2 md:text-left"
                      }
                    `}
                  >

                    <div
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
                        padding: "42px 52px",
                      }}
                    >

                      {/* =================================================
                          CONTENT
                      ================================================= */}

                      <div
                        className={`
                          ${
                            isEven
                              ? "ml-auto"
                              : "mr-auto"
                          }
                        `}
                        style={{
                          maxWidth: "620px",
                        }}
                      >

                        {/* YEAR */}

                        <span
                          className="
                            text-sm
                            font-semibold
                            tracking-widest
                            text-[var(--primary)]
                          "
                        >
                          {item.year}
                        </span>


                        {/* TITLE */}

                        <h3
                          className="
                            mt-5
                            text-center
                            text-2xl
                            font-bold
                            leading-tight
                            text-[var(--foreground)]
                            transition-colors
                            duration-300
                          "
                        >
                          {item.title}
                        </h3>


                        {/* DESCRIPTION */}

                        <p
                          className="
                            mt-7
                            text-base
                            leading-8
                            text-[var(--text-secondary)]
                            transition-colors
                            duration-300
                          "
                        >
                          {item.description}
                        </p>

                      </div>

                    </div>

                  </div>


                  {/* =================================================
                      TIMELINE ICON
                  ================================================= */}

                  <div
                    className="
                      absolute
                      left-1/2
                      top-8
                      hidden
                      h-12
                      w-12
                      -translate-x-1/2
                      items-center
                      justify-center
                      rounded-full
                      border-4
                      border-[var(--background)]
                      bg-[var(--primary)]
                      text-white
                      shadow-lg
                      md:flex
                    "
                  >

                    <Icon
                      size={22}
                      strokeWidth={2}
                    />

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </Container>
    </section>
  );
}