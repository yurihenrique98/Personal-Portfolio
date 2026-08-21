import Image from "next/image";
import Button from "./Button";

type Project = {
  featured: boolean;
  title: string;
  category: string;
  image: string;
  description: string;
  technologies: string[];
  highlights: string[];
  github: string;
  demo: string;
};

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <div
      className="
        w-full
        max-w-6xl
        rounded-3xl
        border
        border-[var(--card-border)]
        bg-[var(--card)]
        shadow-lg
        transition-all
        duration-300
        hover:shadow-xl
      "
      style={{
        padding: "38px 42px",
      }}
    >

      {/* =====================================================
          PROJECT HEADER
      ===================================================== */}

      <div
        className="
          flex
          flex-col
          gap-6
          sm:flex-row
          sm:items-start
          sm:justify-between
        "
      >

        {/* TITLE + CATEGORY */}

        <div className="min-w-0 flex-1">

          <h3
            className="
              text-2xl
              font-bold
              leading-tight
              text-[var(--foreground)]
              transition-colors
              duration-300
            "
          >
            {project.title}
          </h3>

          <p
            className="
              mt-3
              text-base
              font-medium
              leading-7
              text-[var(--text-secondary)]
              transition-colors
              duration-300
            "
          >
            {project.category}
          </p>

        </div>


        {/* GITHUB BUTTON */}

        <div
          className="
            shrink-0
            self-start
          "
        >
          <Button href={project.github}>
            GitHub Repository
          </Button>
        </div>

      </div>


      {/* =====================================================
          DESCRIPTION
      ===================================================== */}

      <div
        style={{
          marginTop: "28px",
        }}
      >

        <p
          className="
            max-w-5xl
            text-base
            leading-8
            text-[var(--text-secondary)]
            transition-colors
            duration-300
            md:text-lg
          "
        >
          {project.description}
        </p>

      </div>


      {/* =====================================================
          TECHNOLOGIES
      ===================================================== */}

      <div
        style={{
          marginTop: "28px",
        }}
      >

        <div className="flex flex-wrap gap-3">

          {project.technologies.map((tech) => (

            <span
              key={tech}
              className="
                inline-flex
                items-center
                justify-center
                whitespace-nowrap
                rounded-full
                border
                border-[var(--card-border)]
                bg-[var(--section)]
                px-4
                py-2
                text-sm
                font-medium
                text-[var(--foreground)]
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:border-[var(--primary)]
                hover:text-[var(--primary)]
              "
            >
              {tech}
            </span>

          ))}

        </div>

      </div>


      {/* =====================================================
          HIGHLIGHTS
      ===================================================== */}

      <div
        style={{
          marginTop: "28px",
        }}
        className="
          grid
          gap-3
          sm:grid-cols-2
        "
      >

        {project.highlights.map((item) => (

          <div
            key={item}
            className="
              flex
              items-center
              gap-2
              text-sm
              text-[var(--text-secondary)]
              transition-colors
              duration-300
              md:text-base
            "
          >

            <span
              className="
                shrink-0
                font-semibold
                text-[var(--primary)]
              "
            >
              ✓
            </span>

            <span>
              {item}
            </span>

          </div>

        ))}

      </div>


      {/* =====================================================
          PROJECT IMAGE
      ===================================================== */}

      <div
        style={{
          marginTop: "34px",
        }}
        className="
          flex
          justify-center
        "
      >

        <div
          className="
            w-full
            max-w-4xl
            overflow-hidden
            rounded-2xl
            shadow-lg
          "
        >

          <Image
            src={project.image}
            alt={`${project.title} application screenshot`}
            width={1200}
            height={700}
            className="
              h-auto
              max-h-[480px]
              w-full
              object-contain
              transition-transform
              duration-500
              hover:scale-[1.01]
            "
          />

        </div>

      </div>

    </div>
  );
}