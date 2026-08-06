import Container from "../layouts/Container";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section className="min-h-[85vh] flex items-center">
      <Container>
        <div className="max-w-4xl">

          <p className="text-blue-500 font-semibold text-lg mb-4">
            {profile.name}
          </p>

          <h1 className="text-6xl font-bold leading-tight mb-6">
            {profile.title}
          </h1>

          <p className="text-2xl text-slate-300 leading-relaxed mb-6">
            {profile.subtitle}
          </p>

          <p className="text-lg text-slate-400 leading-8 max-w-3xl mb-10">
            {profile.description}
          </p>

          <div className="flex gap-4">

            <a
              href="#projects"
              className="rounded-xl bg-blue-600 px-6 py-4 font-semibold transition hover:bg-blue-700"
            >
              View Projects
            </a>

            <a
              href={profile.cv}
              download
              className="rounded-xl border border-blue-600 px-6 py-4 font-semibold transition hover:bg-blue-600"
            >
              Download CV
            </a>

          </div>

        </div>
      </Container>
    </section>
  );
}