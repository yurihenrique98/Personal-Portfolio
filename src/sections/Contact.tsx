import {
  Code2,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import Container from "../layouts/Container";
import { socials } from "../data/socials";

const icons = {
  GitHub: Code2,
  LinkedIn: BriefcaseBusiness,
  Email: Mail,
};

export default function Contact() {
  return (
    <section
      id="contact"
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
            marginBottom: "80px",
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
            Contact
          </h2>

          <p
            className="
              mt-4
              w-full
              text-lg
              leading-8
              text-[var(--text-secondary)]
              transition-colors
              duration-300
            "
          >
            I'm open to graduate and junior software development
            opportunities, collaborations, and projects where I can
            contribute, learn, and continue growing as a developer.
          </p>

        </div>


        {/* =====================================================
            CONTACT CARDS
        ===================================================== */}

        <div
          className="
            grid
            gap-8
            lg:grid-cols-3
          "
        >

          {socials.map((social) => {

            const Icon =
              icons[social.name as keyof typeof icons];

            return (
              <a
                key={social.name}
                href={social.href}
                target={
                  social.name === "Email"
                    ? undefined
                    : "_blank"
                }
                rel={
                  social.name === "Email"
                    ? undefined
                    : "noopener noreferrer"
                }
                className="
                  group
                  relative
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
                  padding: "30px",
                }}
              >

                {/* =================================================
                    ICON + TITLE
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
                      h-14
                      w-14
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      bg-[var(--section)]
                      text-[var(--primary)]
                      transition-all
                      duration-300
                      group-hover:bg-[var(--primary)]
                      group-hover:text-white
                    "
                  >
                    <Icon
                      size={27}
                      strokeWidth={2}
                    />
                  </div>

                  <h3
                    className="
                      text-2xl
                      font-bold
                      text-[var(--foreground)]
                      transition-colors
                      duration-300
                    "
                  >
                    {social.name}
                  </h3>

                </div>


                {/* =================================================
                    ARROW
                ================================================= */}

                <ArrowUpRight
                  size={22}
                  className="
                    absolute
                    right-8
                    top-1/2
                    -translate-y-1/2
                    text-[var(--text-secondary)]
                    transition-all
                    duration-300
                    group-hover:-translate-y-[calc(50%+4px)]
                    group-hover:translate-x-1
                    group-hover:text-[var(--primary)]
                  "
                />


                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <p
                  className="
                    mt-7
                    w-full
                    text-center
                    text-base
                    leading-8
                    text-[var(--text-secondary)]
                    transition-colors
                    duration-300
                  "
                >
                  {social.description}
                </p>

              </a>
            );

          })}

        </div>


        {/* =====================================================
            FINAL MESSAGE
        ===================================================== */}

        <div
          className="
            rounded-3xl
            border
            border-[var(--card-border)]
            bg-[var(--card)]
            px-12
            py-12
            text-center
            shadow-lg
            transition-all
            duration-300
          "
          style={{
            marginTop: "65px",
            padding: "30px",
          }}
        >

          <h3
            className="
              text-2xl
              font-bold
              text-[var(--foreground)]
              transition-colors
              duration-300
            "
          >
            Let's build something together.
          </h3>

          <p
            className="
              mt-5
              w-full
              text-base
              leading-8
              text-[var(--text-secondary)]
              transition-colors
              duration-300
            "
          >
            I'm always interested in opportunities to learn,
            collaborate, and build useful software. I'm open to
            working across different areas of software development
            and adapting to new technologies and environments.
          </p>

        </div>

      </Container>
    </section>
  );
}