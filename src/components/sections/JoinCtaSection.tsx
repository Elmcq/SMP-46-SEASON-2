import { communityLinks } from "@/config/server";
import type { ApplicationStatus } from "@/config/applications";
import { useApplicationStatus } from "@/components/sections/hooks";

const statusMessages: Record<ApplicationStatus, string> = {
  "not-open":
    "Pendaftaran dibuka 7 Desember 2026 pukul 15.00 WIB setelah SAS Ganjil SMPN 46 selesai, dan ditutup 21 Desember 2026 pukul 23.59 WIB.",
  open: "Pendaftaran sedang dibuka hingga 21 Desember 2026 pukul 23.59 WIB. Daftar sekarang.",
  closed: "Applications are closed. Stay connected for updates.",
  complete: "Stay connected for updates.",
};

export function JoinCtaSection({ initialNow }: { initialNow: number }) {
  const applicationStatus = useApplicationStatus(initialNow);

  return (
    <section id="join" className="atmosphere-section py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-80" />
      <div className="relative max-w-3xl mx-auto text-center reveal-on-scroll opacity-0 translate-y-12 transition-[translate,opacity] duration-1000 ease-out">
        <h2 className="font-pixel text-2xl sm:text-5xl text-primary text-shadow-pixel mb-6">
          THE NEXT CHAPTER BEGINS
        </h2>
        <p className="font-mc text-2xl text-foreground/90 mb-10">
          {statusMessages[applicationStatus]}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={communityLinks.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="font-pixel text-xs bg-primary text-primary-foreground px-8 py-5 pixel-border transition-[transform,background-color,color] duration-200 hover:translate-y-1 hover:bg-accent hover:text-accent-foreground inline-block enchant-glint"
          >
            JOIN DISCORD
          </a>
        </div>
      </div>
    </section>
  );
}
