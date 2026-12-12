import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const PROJECTS = [
  {
    name: "Geddit",
    logo: "/projects/geddit.svg",
    logoHasTile: false,
    url: "https://www.geddit.ca",
    domain: "geddit.ca",
    description:
      "Practical help for everyday problems in BC — home and property, auto, consumer, work and renting. Free to start, with a personalized plan for $15.",
  },
  {
    name: "AskEmAll",
    logo: "/projects/askemall.svg",
    logoHasTile: true,
    url: "https://askemall.com",
    domain: "askemall.com",
    description:
      "Ask one question and get every AI's answer side by side, so you can compare.",
  },
  {
    name: "RentalRights",
    logo: "/projects/rentalrights.svg",
    logoHasTile: true,
    url: "https://www.rentalrights.ca",
    domain: "rentalrights.ca",
    description:
      "Plain-language tenancy tools for BC and Ontario: rights checker, rent-increase calculator, letter generators.",
  },
  {
    name: "StrataRights",
    logo: "/projects/stratarights.svg",
    logoHasTile: false,
    url: "https://www.stratarights.ca",
    domain: "stratarights.ca",
    description:
      "Plain-language strata and condo tools for BC and Ontario: checkers, calculators and guides.",
  },
  {
    name: "TravelRights",
    logo: "/projects/travelrights.svg",
    logoHasTile: true,
    url: "https://www.travelrights.ca",
    domain: "travelrights.ca",
    description:
      "Plain-language travel tools for Canadians: flight compensation and baggage checkers, passport timing, country advisory guides and a lost-passport emergency checklist.",
  },
  {
    name: "Eatsicle",
    logo: "/projects/eatsicle.svg",
    logoHasTile: false,
    url: "https://www.eatsicle.com",
    domain: "eatsicle.com",
    description:
      "The dish everyone's actually there for: the signature dish to order at every Vancouver restaurant, with prices, budget picks and dietary notes.",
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
        <h1 className="mt-8">
          <Image
            src="/wordmark-hero.png"
            alt="Caamo Labs"
            width={1400}
            height={250}
            priority
            className="h-auto w-[min(560px,85vw)]"
          />
        </h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-ink/85">
          We&rsquo;re a Vancouver-based team building small tools that
          answer big everyday questions.
        </p>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          The studio behind Geddit, AskEmAll, RentalRights, StrataRights,
          TravelRights and Eatsicle.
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
            Six small sites, each built around one job: turning a confusing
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
                <span className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-cream">
                      <Image
                        src={project.logo}
                        alt=""
                        width={44}
                        height={44}
                        unoptimized
                        className={
                          project.logoHasTile ? "h-full w-full" : "h-9 w-9"
                        }
                      />
                    </span>
                    <span className="font-display text-2xl font-semibold text-ink group-hover:text-terra-dark">
                      {project.name}
                    </span>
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
          British Columbia. Our team&rsquo;s focus is creating websites that
          answer questions about everyday problems, clearly and in plain
          language. Every project is designed, built and maintained by our
          team, and new tools are added as they are ready.
        </p>
      </section>
    </div>
  );
}
