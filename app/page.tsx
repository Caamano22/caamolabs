import Image from "next/image";

const PROJECTS = [
  {
    name: "Geddit",
    url: "https://geddit.ca",
    domain: "geddit.ca",
    description:
      "Practical help for everyday problems in BC — home and property, auto, consumer, work and renting. Free to start, with a personalized plan for $15.",
  },
  {
    name: "AskEmAll",
    url: "https://askemall.com",
    domain: "askemall.com",
    description:
      "Ask one question and get every AI's answer side by side, so you can compare.",
  },
  {
    name: "RentalRights",
    url: "https://rentalrights.ca",
    domain: "rentalrights.ca",
    description:
      "Plain-language tenancy tools for BC and Ontario: rights checker, rent-increase calculator, letter generators.",
  },
  {
    name: "StrataRights",
    url: "https://stratarights.ca",
    domain: "stratarights.ca",
    description:
      "Plain-language strata and condo tools for BC and Ontario: checkers, calculators and guides.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
        <Image
          src="/logo-icon.webp"
          alt=""
          width={1600}
          height={1600}
          priority
          className="h-20 w-20 rounded-3xl shadow-sm sm:h-24 sm:w-24"
        />
        <h1 className="mt-8 font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
          Caamo Labs
        </h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-ink/85">
          We&rsquo;re a Vancouver-based team building small tools that
          answer big everyday questions.
        </p>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          The studio behind Geddit, AskEmAll, RentalRights and StrataRights.
        </p>
        <a
          href="#projects"
          className="mt-8 inline-block rounded-full bg-terra px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-terra-dark"
        >
          See the projects
        </a>
      </section>

      {/* Projects */}
      <section id="projects" className="border-t border-line bg-cream-deep/50">
        <div className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Projects
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
            Four small sites, each built around one job: turning a confusing
            question into a clear next step.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PROJECTS.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col rounded-2xl border border-line bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-terra/50 hover:shadow-md"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-2xl font-semibold text-ink group-hover:text-terra-dark">
                    {project.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-lg font-bold text-terra transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </span>
                <span className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/80">
                  {project.description}
                </span>
                <span className="mt-5 text-sm font-semibold text-terra-dark">
                  {project.domain}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
          About the lab
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/85">
          Caamo Labs is an independent web studio based in Vancouver,
          British Columbia. Our team designs, builds and runs every project
          in-house. Each one starts the same way — a question people keep
          asking that deserves a plainer answer — and stays free to use
          wherever it can. New tools are added as they&rsquo;re ready.
          There&rsquo;s always something else in the lab.
        </p>
      </section>
    </div>
  );
}
