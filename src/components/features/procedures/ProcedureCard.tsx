import Image from "next/image";
import { Chip } from "@/components/ui/Chip";
import { ArrowUpRight, Clock } from "@/components/ui/icons";
import { categoryLabels } from "@/data/procedures";
import type { Procedure } from "@/domain/types";
import { OpenBookingButton } from "@/components/features/booking/OpenBookingButton";
import { ClickableCard } from "./ClickableCard";

interface ProcedureCardProps {
  procedure: Procedure;
  index?: number;
}

export function ProcedureCard({ procedure, index }: ProcedureCardProps) {
  const titleId = `procedure-${procedure.id}`;

  return (
    <ClickableCard
      aria-labelledby={titleId}
      className="group relative flex h-full cursor-pointer flex-col rounded-[2rem] border border-sand/50 bg-cream p-2.5 shadow-sm shadow-wine/5 transition duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-2xl hover:shadow-wine/15 focus-within:ring-2 focus-within:ring-wine/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-blush md:aspect-[5/4]">
        <Image
          src={procedure.image.src}
          alt={procedure.image.alt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/55 via-transparent to-transparent"
        />

        <Chip tone="soft" className="pointer-events-none absolute left-3 top-3">
          {categoryLabels[procedure.category]}
        </Chip>

        {typeof index === "number" && (
          <span
            aria-hidden
            className="pointer-events-none absolute right-4 top-2 font-serif text-5xl leading-none text-cream/40"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        )}

        <p className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-cream/95 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-wine shadow-md backdrop-blur-sm">
          <Clock aria-hidden className="size-3.5 text-gold" />
          {procedure.durationLabel}
        </p>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-3 pt-6">
        <h3 id={titleId} className="font-serif text-2xl leading-snug text-wine md:text-[1.7rem]">
          {procedure.title}
        </h3>
        <span
          aria-hidden
          className="mt-4 block h-px w-10 bg-gold/50 transition-all duration-300 group-hover:w-20"
        />
        <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed">{procedure.summary}</p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-sand/60 pt-4">
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-mauve">
            Detalhes e agendamento
          </span>
          <OpenBookingButton
            procedure={procedure}
            variant="ghost"
            className="static cursor-pointer px-0 after:absolute after:inset-0 after:z-10 after:rounded-[2rem] after:content-['']"
            trailingIcon={
              <span className="grid size-8 place-items-center rounded-full bg-wine text-cream transition duration-300 group-hover:bg-wine-deep group-hover:shadow-md">
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            }
            aria-label={`Saiba mais e agende: ${procedure.title}`}
          >
            Saiba mais
          </OpenBookingButton>
        </div>
      </div>
    </ClickableCard>
  );
}