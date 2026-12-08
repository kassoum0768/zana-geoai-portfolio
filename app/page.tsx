import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/projects";
import TrainingGallery from "@/components/TrainingGallery";

// ======================================================
// PHOTOS DE LA FORMATION UFHB
// ======================================================

const trainingPhotos = [
  {
    src: "/images/training/Ufh1.jpg",
    title: "Formation Python",
    alt: "Formation Python aux étudiants de Licence 3 Géographie à l'UFHB",
  },
  {
    src: "/images/training/ufh3.jpg",
    title: "Formation Data Science & IA",
    alt: "Formation en Data Science et intelligence artificielle à l'UFHB",
  },
  {
    src: "/images/training/Ufh2.jpg",
    title: "Photo de famille",
    alt: "Photo de famille avec les participants de GeoCompétences",
  },
];

// ======================================================
// PHOTOS DE LA FORMATION SUCAF
// ======================================================

const sucafPhotos = [
  {
    src: "/images/training/sucaf/sucaf1.png",
    title: "Formation IA générative",
    alt: "Formation en intelligence artificielle générative chez SUCAF",
  },
  {
    src: "/images/training/sucaf/sucaf2.png",
    title: "Atelier pratique",
    alt: "Atelier pratique sur les usages de l'intelligence artificielle chez SUCAF",
  },
  {
    src: "/images/training/sucaf/sucaf3.png",
    title: "Formation exécutive",
    alt: "Session de formation du Comité de Direction de SUCAF",
  },
];

// ======================================================
// FOND GEOAI
// ======================================================

function GeoAIBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <Image
        src="/images/geoai-background.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-[#081522]/15" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,21,34,0.35)_0%,transparent_75%)]" />

      <div className="absolute inset-0 bg-gradient-to-b from-[#081522]/10 via-transparent to-[#081522]/90" />
    </div>
  );
}

// ======================================================
// PAGE D'ACCUEIL
// ======================================================

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#081522] text-white">

      {/* ================= HEADER ================= */}

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#081522]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-5">
          <Link
            href="/"
            className="min-w-0 text-sm font-bold leading-tight tracking-tight sm:text-lg"
          >
            Zana Kassoum Koné
            <span className="hidden sm:inline">, </span>
            <span className="block text-[11px] font-semibold text-emerald-400 sm:inline sm:text-lg sm:font-bold">
              Data Scientist & GeoAI Engineer
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-3 sm:gap-6">

            {/* MENU DES PROJETS */}

            <details className="project-dropdown relative">
              <summary className="flex cursor-pointer list-none items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/50 px-3 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-400/10 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm">
                Voir mes réalisations
                <span className="dropdown-arrow text-xs">⌄</span>
              </summary>

              <div className="project-dropdown-menu absolute right-0 top-full z-50 mt-3 w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-white/10 bg-[#102638] p-2 shadow-2xl sm:w-[390px]">
                <div className="px-4 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
                    Selected Projects
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Explorer mes travaux et études de cas
                  </p>
                </div>

                <div className="max-h-[65vh] overflow-y-auto">
                  {projects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="project-dropdown-item block rounded-lg border-t border-white/5 px-4 py-3 transition hover:bg-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-emerald-400">
                          {project.number}
                        </span>

                        <span className="text-sm font-semibold text-white">
                          {project.title}
                        </span>

                        <span className="ml-auto text-emerald-400">
                          ↗
                        </span>
                      </div>

                      <p className="mt-2 pl-7 text-xs leading-5 text-slate-400">
                        {project.summary}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="border-t border-white/10 px-4 py-3">
                  <p className="text-[10px] text-slate-500">
                    DATA SCIENCE · GEOAI · GENERATIVE AI
                  </p>
                </div>
              </div>
            </details>

            <Link
              href="#contact"
              className="hidden text-sm text-slate-300 transition hover:text-emerald-400 sm:block"
            >
              Contact ↗
            </Link>
          </div>
        </nav>
      </header>

      {/* ================= HERO SECTION ================= */}

      <section
        id="home"
        className="relative isolate flex min-h-[80svh] items-center justify-center overflow-hidden px-4 py-12 sm:min-h-[85vh] sm:px-6 sm:py-20"
      >
        <GeoAIBackground />

        <div className="relative z-10 mx-auto w-full max-w-7xl -translate-y-4 sm:-translate-y-24">
          <div className="mx-auto max-w-6xl text-center">
            <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-300 sm:mb-8 sm:text-xs sm:tracking-[0.3em]">
              WELCOME TO MY PROFESSIONAL PORTFOLIO
            </p>

            <h2 className="mx-auto mt-6 max-w-4xl text-xl font-medium leading-relaxed text-slate-100 sm:mt-8 sm:text-2xl">
              Data Science, Geospatial Intelligence
              <span className="text-emerald-400"> & </span>
              Generative AI.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:mt-6 sm:text-base sm:leading-8">
              Je conçois des approches de modélisation et des solutions
              d'intelligence artificielle pour transformer les données
              en informations utiles à la décision, à la recherche et
              à l'innovation.
            </p>

            {/* EXPERTISE SLIDER */}

            <div
              className="expertise-window mx-auto mt-10 sm:mt-12"
              aria-label="Mes trois domaines d'expertise"
            >
              <div className="expertise-track">

                <article className="expertise-panel">
                  <span className="expertise-number">
                    01 - EXPERTISE
                  </span>
                  <h2>Data Science</h2>
                  <p>
                    Statistical Modeling · Machine Learning · Data Analytics
                  </p>
                </article>

                <article className="expertise-panel">
                  <span className="expertise-number">
                    02 - EXPERTISE
                  </span>
                  <h2>GeoAI & Remote Sensing</h2>
                  <p>
                    Satellite Imagery · GIS · Earth Observation
                  </p>
                </article>

                <article className="expertise-panel">
                  <span className="expertise-number">
                    03 - EXPERTISE
                  </span>
                  <h2>Generative AI</h2>
                  <p>
                    Large Language Models · RAG · Intelligent Assistants
                  </p>
                </article>

                {/* DUPLICATION POUR LE DÉFILEMENT CONTINU */}

                <article
                  className="expertise-panel"
                  aria-hidden="true"
                >
                  <span className="expertise-number">
                    01 - EXPERTISE
                  </span>
                  <h2>Data Science</h2>
                  <p>
                    Statistical Modeling · Machine Learning · Data Analytics
                  </p>
                </article>
              </div>
            </div>

            {/* BOUTONS */}

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
              <a
                href="#about"
                className="w-full max-w-xs rounded-full bg-emerald-400 px-7 py-3.5 text-center text-sm font-semibold text-[#081522] transition hover:-translate-y-1 hover:bg-emerald-300 sm:w-auto"
              >
                Découvrir mon profil
              </a>

              <a
                href="mailto:konezanakassoum@gmail.com"
                className="w-full max-w-xs rounded-full border border-white/20 bg-[#081522]/30 px-7 py-3.5 text-center text-sm text-white backdrop-blur-sm transition hover:border-emerald-400 hover:text-emerald-300 sm:w-auto"
              >
                Me contacter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="relative z-10 border-t border-white/10 bg-[#0b1c2a] px-4 py-14 sm:px-6 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              À propos
            </p>

            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
              Science, technologie et innovation.
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-slate-400 sm:leading-8">
            <p>
              Data Scientist chez Data354 à Abidjan, je travaille sur
              des problématiques de Data Science, de modélisation
              statistique, de Machine Learning et d'intelligence
              artificielle géospatiale.
            </p>

            <p>
              Mon parcours associe recherche appliquée, développement
              de solutions GeoAI et transmission des compétences à
              travers des formations universitaires et professionnelles.
            </p>

            <p className="text-slate-300">
              Diplômé du Master Data Science, Big Data et Intelligence
              Artificielle, Institut National Polytechnique
              Félix Houphouët-Boigny (INP-HB) · International Data Science
              Institute (IDSI) · Mention Très Bien (2023–2025).
            </p>
          </div>
        </div>
      </section>

      {/* ================= FORMATION & TRANSMISSION ================= */}

      <section
        id="training"
        className="border-t border-white/10 bg-[#081522] px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-7xl">

          {/* TITRE DE SECTION */}

          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Formation & Transmission
            </p>

            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
              Partager les connaissances.
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Des interventions auprès des étudiants et des dirigeants
              autour de la programmation, de la Data Science et de l'IA.
            </p>
          </div>

          {/* ================= FORMATION UFHB ================= */}

          <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">

            <div>
              <p className="text-xs font-semibold text-emerald-400">
                PROJET GEOCOMPÉTENCES
              </p>

              <h3 className="mt-3 text-xl font-semibold">
                Python & Intelligence Artificielle
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Université Félix Houphouët-Boigny · Cocody
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Formation des étudiants de Licence 3 en Géographie
                aux compétences numériques, à la programmation Python,
                à l'analyse et à la visualisation des données, ainsi
                qu'aux applications de la Data Science et de l'IA.
              </p>

              <span className="mt-5 inline-block text-xs text-slate-500">
                Enseignement · Python · Data Science · GeoAI
              </span>
            </div>

            {/* GALERIE UFHB */}

            <TrainingGallery
              photos={trainingPhotos}
              organization="UFHB"
            />
          </div>

          {/* ================= FORMATION SUCAF ================= */}

          <div className="mt-14 border-t border-white/10 pt-10 sm:mt-16">

            <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 lg:flex-row lg:items-end">

              <div>
                <p className="text-xs font-semibold text-emerald-400">
                  FORMATION EXÉCUTIVE
                </p>

                <h3 className="mt-3 text-xl font-semibold sm:text-2xl">
                  Intelligence Artificielle générative · SUCAF
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Formation destinée au Comité de Direction (CODIR).
                </p>
              </div>

              <span className="text-xs text-slate-500">
                Executive Training
              </span>
            </div>

            <p className="mb-8 max-w-3xl text-sm leading-7 text-slate-400">
              Accompagnement des dirigeants dans la compréhension
              des opportunités de l'intelligence artificielle générative,
              ses applications professionnelles, ses enjeux et son
              intégration dans les processus de décision.
            </p>

            {/* GALERIE SUCAF */}

            <TrainingGallery
              photos={sucafPhotos}
              organization="SUCAF"
            />
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="border-t border-white/10 bg-[#0b1c2a] px-4 py-14 sm:px-6 sm:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Contact
          </p>

          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-2xl text-2xl font-semibold sm:text-4xl">
                Collaborons sur de nouvelles idées.
              </h2>

              <p className="mt-4 text-sm text-slate-400">
                Projets · Recherche · Formation · Opportunités professionnelles
              </p>
            </div>

            <a
              href="mailto:konezanakassoum@gmail.com"
              className="w-fit rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-semibold text-[#081522] transition hover:bg-emerald-300"
            >
              Me contacter ↗
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="border-t border-white/10 px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 Zana Kassoum Koné. Tous droits réservés.
          </p>

          <Link
            href="https://www.linkedin.com/in/zana-kone"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-emerald-400"
          >
            LinkedIn ↗
          </Link>
        </div>
      </footer>

    </main>
  );
}