import { profile } from "../data/profile";

export default function Navbar() {
  return (
    <header
      style={{
        padding: "25px 0",
        borderBottom: "1px solid #1e293b",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 20px",
        }}
      >
        <h2>{profile.shortName}</h2>

        <nav
          style={{
            display: "flex",
            gap: "30px",
          }}
        >
          <a href="#about">About</a>

          <a href="#projects">Projects</a>

          <a href="#skills">Skills</a>

          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}