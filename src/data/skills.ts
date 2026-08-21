export type SkillCategory = {
  title: string;
  icon: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    icon: "Monitor",
    description:
      "Building responsive, intuitive and component-based interfaces using modern web frameworks, with a focus on usability and clean UI design.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Flutter",
      "Dart",
    ],
  },

  {
    title: "Backend & APIs",
    icon: "Server",
    description:
      "Developing RESTful APIs, backend services and application logic to support reliable data flow and full-stack application workflows.",
    skills: [
      "Python",
      "Java",
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
    ],
  },

  {
    title: "Cloud & Databases",
    icon: "Cloud",
    description:
      "Working with Firebase services, cloud authentication and SQL/NoSQL databases to manage application data, users and storage.",
    skills: [
      "Firebase",
      "Firestore",
      "Firebase Authentication",
      "Firebase Storage",
      "SQLite",
    ],
  },

  {
    title: "AI & Development Tools",
    icon: "Brain",
    description:
      "Exploring computer vision and generative AI models alongside modern version-control tools and software development workflows.",
    skills: [
      "Stable Diffusion",
      "YOLO",
      "Roboflow",
      "SAM",
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Figma",
    ],
  },
];