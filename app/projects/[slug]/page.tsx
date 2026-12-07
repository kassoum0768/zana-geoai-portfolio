import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#081522] text-white">
      {/* HEADER */}
      <header className="border-b border-white/10 bg-[#081522]/95">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-sm text-slate-300 transition hover:text-emerald-400"
          >
            ← Retour à l'accueil
          </Link>
          <span className="text-xs text-slate-500">Projet {project.number}</span>
        </nav>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-14">
        {/* TITRE */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          {project.category}
        </p>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base text-slate-300">{project.subtitle}</p>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-400">
          {project.summary}
        </p>

        {/* CHIFFRES CLÉS */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {project.facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-white/10 bg-[#102638] p-4"
            >
              <p className="text-xl font-semibold text-emerald-400">
                {fact.value}
              </p>
              <p className="mt-1 text-xs text-slate-400">{fact.label}</p>
            </div>
          ))}
        </div>

        {/* CONTEXTE & OBJECTIF */}
        <section className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-400">
              Contexte
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              {project.context}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-400">
              Objectif
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              {project.objective}
            </p>
          </div>
        </section>

        {/* DÉFIS */}
        <section className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-400">
            Défis
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-400">
            {project.challenges.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-emerald-400">•</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* MÉTHODOLOGIE */}
        <section className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-400">
            Méthodologie
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.methodology.map((step, index) => (
              <div
                key={step.title}
                className="rounded-xl border border-white/10 bg-[#0b1c2a] p-5"
              >
                <p className="text-xs font-semibold text-emerald-400">
                  0{index + 1}
                </p>
                <h3 className="mt-2 text-sm font-semibold">{step.title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* TECHNOLOGIES */}
        <section className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-400">
            Technologies
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-emerald-400/30 px-3 py-1 text-xs text-emerald-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* CONTRIBUTIONS */}
        <section className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-400">
            Contributions
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-400">
            {project.contributions.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-emerald-400">•</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* GALERIE (uniquement si des images existent) */}
        {project.gallery.length > 0 && (
          <section className="mt-14">
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-400">
              Résultats visuels
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {project.gallery.map(
                (image) =>
                  image.src && (
                    <figure key={image.src}>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#102638]">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-2 text-xs text-slate-400">
                        {image.caption}
                      </figcaption>
                    </figure>
                  )
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}