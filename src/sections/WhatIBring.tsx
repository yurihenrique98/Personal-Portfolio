import {
  Wrench,
  Layers3,
  Brain,
  Sparkles,
} from "lucide-react";

import Container from "../layouts/Container";

const strengths = [
  {
    title: "Practical Problem Solving",
    icon: Wrench,
    description:
      "My hands-on engineering background developed a strong approach to troubleshooting, precision and understanding problems from the root cause.",
  },

  {
    title: "Broad Software Skills",
    icon: Layers3,
    description:
      "Experience building applications across frontend, backend, APIs, databases and mobile development, allowing me to approach problems from different perspectives.",
  },

  {
    title: "AI Integration",
    icon: Brain,
    description:
      "Practical experience integrating computer vision and generative AI technologies into software applications and user-facing solutions.",
  },

  {
    title: "Adaptability & Drive",
    icon: Sparkles,
    description:
      "Proven ability to learn new technologies, adapt to unfamiliar environments and overcome challenges while working towards long-term goals.",
  },
];

export default function WhatIBring() {
  return (
    <section
      id="what-i-bring"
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
            What I Bring
          </h2>

          <p
            className="
              mt-4
              text-lg
              leading-8
              text-[var(--text-secondary)]
              transition-colors
              duration-300
            "
          >
            Beyond technical skills, I bring a practical mindset,
            adaptability and a genuine willingness to learn and grow.
          </p>

        </div>


        {/* =====================================================
            STRENGTH CARDS
        ===================================================== */}

        <div
          className="
            grid
            gap-8
            md:grid-cols-2
          "
        >

          {strengths.map((strength) => {

            const Icon = strength.icon;

            return (
              <div
                key={strength.title}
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
                    gap-4
                  "
                >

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


                  <h3
                    className="
                      text-xl
                      font-bold
                      text-[var(--foreground)]
                      transition-colors
                      duration-300
                    "
                  >
                    {strength.title}
                  </h3>

                </div>


                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <div
                  style={{
                    marginTop: "28px",
                    paddingLeft: "8px",
                    paddingRight: "8px",
                  }}
                >

                  <p
                    className="
                      text-center
                      text-base
                      leading-7
                      text-[var(--text-secondary)]
                      transition-colors
                      duration-300
                    "
                  >
                    {strength.description}
                  </p>

                </div>

              </div>
            );

          })}

        </div>

      </Container>
    </section>
  );
}