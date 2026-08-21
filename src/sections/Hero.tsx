import Container from "../layouts/Container";
import ProfileImage from "../components/ProfileImage";
import Button from "../components/ui/Button";
import TechBadge from "../components/ui/TechBadge";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section
      id="top"
      className="
        min-h-screen
        flex
        items-center
        py-16
        lg:py-20
      "
    >
      <Container>

        {/* =====================================================
            TOP HERO ROW
        ===================================================== */}

        <div
          className="
            grid
            grid-cols-1
            items-center
            gap-12
            lg:grid-cols-2
            lg:gap-16
          "
        >

          {/* LEFT — GREETING + NAME */}

          <div
            className="
              flex
              flex-col
              justify-center
            "
            style={{
              transform: "translateY(-75px)",
            }}
          >

            <p
              className="
                text-lg
                font-medium
                text-[var(--primary)]
                transition-colors
                duration-300
              "
            >
              👋 Hi, I'm
            </p>

            <h1
              className="
                mt-2
                text-5xl
                font-bold
                leading-none
                text-[var(--foreground)]
                transition-colors
                duration-300
                md:text-6xl
              "
            >
              {profile.shortName}
            </h1>

          </div>


          {/* RIGHT — PROFILE IMAGE */}

          <div
            className="
              flex
              justify-center
              lg:justify-center
            "
            style={{
              transform: "translateY(-50px)",
            }}
          >
            <ProfileImage />
          </div>

        </div>


        {/* =====================================================
            JOB TITLE
        ===================================================== */}

        <div
          className="
            flex
            justify-center
          "
          style={{
            marginTop: "60px",
          }}
        >
          <h2
            className="
              text-center
              text-2xl
              font-semibold
              leading-tight
              text-[var(--foreground)]
              transition-colors
              duration-300
              md:text-3xl
            "
          >
            {profile.title}
          </h2>
        </div>


        {/* =====================================================
            DESCRIPTION
        ===================================================== */}

        <div
          style={{
            marginTop: "35px",
          }}
        >
          <p
            className="
              text-left
              text-lg
             
              text-[var(--text-secondary)]
              transition-colors
              duration-300
              md:text-xl
              md:leading-9
            "
          >
            {profile.description}
          </p>
        </div>


        {/* =====================================================
            BUTTONS
        ===================================================== */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            sm:flex-row
          "
          style={{
            marginTop: "30px",
            gap: "150px",
          }}
        >

          <Button href="#projects">
            🚀 Explore Projects
          </Button>

          <Button
            href={profile.cv}
            variant="secondary"
          >
            📄 Download CV
          </Button>

        </div>


        {/* =====================================================
            TECHNOLOGIES
        ===================================================== */}

        <div
          className="
            flex
            flex-wrap
            justify-center
            gap-6
          "
          style={{
            marginTop: "35px",
          }}
        >
          {profile.technologies.map((tech) => (
            <TechBadge
              key={tech}
              name={tech}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}