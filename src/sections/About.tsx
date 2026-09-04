import Link from "next/link";
import Container from "../layouts/Container";
import StatCard from "../components/ui/StatCard";

export default function About() {
  return (
    <section
      id="about"
      className="py-28"
    >
      <Container>

        {/* =====================================================
            SECTION HEADER
        ===================================================== */}

        <div className="mb-12">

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
            About Me
          </h2>

          <div className="h-8" />

          <p
            className="
              max-w-2xl
              font-bold
              text-center
              text-lg
              leading-8
              text-[var(--text-secondary)]
              transition-colors
              duration-300
            "
          >
            A little about my journey as a software developer.
          </p>

          <div className="h-8" />

        </div>


        {/* =====================================================
            ABOUT CONTENT
        ===================================================== */}

        <div
          className="
            grid
            items-center
            gap-16
            lg:grid-cols-2
          "
        >

          {/* ===================================================
              LEFT — ABOUT TEXT
          =================================================== */}

          <div>

            <p
              className="
                mb-8
                text-lg
                leading-9
                text-[var(--text-secondary)]
                transition-colors
                duration-300
              "
            >
              I’m a{" "}
              <strong className="text-[var(--foreground)]">
                BSc (Hons) Computing graduate
              </strong>{" "}
              based in London, with a background that combines
              hands-on mechanical work, engineering principles,
              and software development.
            </p>

            <p
              className="
                mb-8
                text-lg
                leading-9
                text-[var(--text-secondary)]
                transition-colors
                duration-300
              "
            >
              My journey into technology started early while
              helping my father in his motorcycle workshop in
              Brazil. Working with machines taught me the
              importance of precision, troubleshooting, and
              understanding how small details can affect system
              performance. At the same time, I became increasingly
              curious about computers and began developing my own
              technical knowledge from an early age.
            </p>

            <p
              className="
                mb-8
                text-lg
                leading-9
                text-[var(--text-secondary)]
                transition-colors
                duration-300
              "
            >
              Later, studying Industrial Mechanics and completing
              mandatory military service in Brazil strengthened
              my discipline, attention to detail, responsibility,
              and ability to work effectively as part of a team.
              At 20, I moved to London in search of new
              opportunities and began building a new life in a
              different country and language.
            </p>

            <p
              className="
                mb-8
                text-lg
                leading-9
                text-[var(--text-secondary)]
                transition-colors
                duration-300
              "
            >
              After moving to London, I decided to pursue
              Computing and discovered a passion for building
              software. Throughout my degree, I developed
              full-stack web applications, mobile applications,
              and computer vision systems using technologies such
              as Python, Java, React, Next.js, Node.js, Flutter,
              Firebase, and SQL.
            </p>

            <p
              className="
                text-lg
                leading-9
                text-[var(--text-secondary)]
                transition-colors
                duration-300
              "
            >
              Rather than limiting myself to a single niche, I
              enjoy solving problems across the software stack.
              I am open to graduate and junior opportunities
              across frontend, backend, full-stack, or mobile
              development, and I am eager to apply my existing
              skills while adapting to new tools and technologies.
            </p>

          </div>


          {/* ===================================================
              RIGHT — EDUCATION CARD
          =================================================== */}

          <div
            className="
              rounded-3xl
              border
              border-[var(--card-border)]
              bg-[var(--card)]
              shadow-lg
              transition-all
              duration-300
            "
            style={{
              padding: "42px 48px",
              minHeight: "390px",
            }}
          >

            {/* EDUCATION TITLE */}

            <div
              className="
                flex
                items-center
                justify-center
                gap-6
              "
              style={{
                marginBottom: "34px",
              }}
            >

              <span
                className="
                  hidden
                  h-px
                  flex-1
                  bg-[var(--primary)]
                  sm:block
                "
              />

              <h3
                className="
                  shrink-0
                  text-2xl
                  font-bold
                  text-[var(--foreground)]
                  transition-colors
                  duration-300
                "
              >
                Education
              </h3>

              <span
                className="
                  hidden
                  h-px
                  flex-1
                  bg-[var(--primary)]
                  sm:block
                "
              />

            </div>


            {/* =================================================
                DEGREE
            ================================================= */}

            <div>

              <p
                className="
                  text-lg
                  font-semibold
                  text-[var(--primary)]
                "
              >
                BSc (Hons) Computing
              </p>

              <p
                className="
                  mt-2
                  text-base
                  font-semibold
                  text-[var(--foreground)]
                "
              >
                Bachelor of Science with Honours –
                Second Class (First Division)
              </p>

              <p
                className="
                  mt-2
                  text-base
                  text-[var(--foreground)]
                "
              >
                QA Higher Education
              </p>

              <p
                className="
                  mt-1
                  text-base
                  text-[var(--text-secondary)]
                "
              >
                London • 2022 – 2026
              </p>


              {/* =================================================
                  DEGREE CERTIFICATE BUTTON
              ================================================= */}

              <div className="mt-6 flex justify-center">

                <Link
                  href="/cv/Yuri_Henrique_Degree_Certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    min-h-[44px]
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[var(--primary)]
                    px-6
                    py-3
                    text-sm
                    font-semibold
                    tracking-wide
                    text-white
                    shadow-md
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:scale-[1.02]
                    hover:shadow-lg
                    active:scale-95
                  "
                >
                  🎓 View Degree Certificate
                </Link>

              </div>

            </div>


            {/* =================================================
                SEPARATOR
            ================================================= */}

            <div
              className="h-px bg-[var(--card-border)]"
              style={{
                margin: "28px 0",
              }}
            />


            {/* =================================================
                CAREER GOAL
            ================================================= */}

            <div>

              <p
                className="
                  text-lg
                  font-semibold
                  text-[var(--primary)]
                "
              >
                Career Goal
              </p>

              <p
                className="
                  mt-2
                  text-base
                  text-[var(--foreground)]
                "
              >
                Graduate / Junior Software Developer
              </p>

            </div>


            {/* =================================================
                SEPARATOR
            ================================================= */}

            <div
              className="h-px bg-[var(--card-border)]"
              style={{
                margin: "28px 0",
              }}
            />


            {/* =================================================
                INTERESTS
            ================================================= */}

            <div>

              <p
                className="
                  text-lg
                  font-semibold
                  text-[var(--primary)]
                "
              >
                Interests
              </p>

              <p
                className="
                  mt-2
                  text-base
                  leading-7
                  text-[var(--foreground)]
                "
              >
                Full-Stack Development, Artificial Intelligence,
                Mobile Development, UX/UI Design
              </p>

            </div>

          </div>

        </div>


        {/* =====================================================
            STATISTICS
        ===================================================== */}

        <div
          className="
            grid
            grid-cols-2
            gap-4
            md:grid-cols-4
          "
          style={{
            marginTop: "80px",
          }}
        >

          <StatCard
            number="6+"
            label="Major Projects"
          />

          <StatCard
            number="4"
            label="Years of Study"
          />

          <StatCard
            number="Full"
            label="Stack Developer"
          />

          <StatCard
            number="AI"
            label="Enthusiast"
          />

        </div>

      </Container>
    </section>
  );
}