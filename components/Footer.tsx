import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-terra text-cream">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <Image
          src="/logo-dark.webp"
          alt="Caamo Labs"
          width={2240}
          height={1120}
          className="h-14 w-auto"
        />
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-cream/90">
          Caamo Labs is the studio behind Geddit, AskEmAll, RentalRights,
          StrataRights, TravelRights and Eatsicle.
        </p>
        <p className="mt-6 text-sm">
          <a
            href="https://www.youtube.com/@CaamoLabs"
            target="_blank"
            rel="noreferrer"
            className="text-cream/90 underline decoration-cream/40 underline-offset-4 hover:text-cream hover:decoration-cream"
          >
            Watch our short how-to videos on YouTube
          </a>
        </p>
        <p className="mt-8 border-t border-cream/25 pt-5 text-sm text-cream/80">
          © 2026 Caamo Labs · Vancouver, British Columbia
        </p>
      </div>
    </footer>
  );
}
