import Image from "next/image";
import { Chip } from "@/components/ui/Chip";
import { ArrowUpRight, Clock } from "@/components/ui/icons";
import { categoryLabels } from "@/data/procedures";
import type { Procedure } from "@/domain/types";
import { OpenBookingButton } from "@/components/features/booking/OpenBookingButton";

interface ProcedureCardProps {
  procedure: Procedure;
}

export function ProcedureCard({ procedure }: ProcedureCardProps) {
  const titleId = `procedure-${procedure.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className="flex h-full flex-col rounded-[2rem] border border-sand/50 bg-cream p-2.5 shadow-sm shadow-wine/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-blush">
        <Image
          src={procedure.image.src}
          alt={procedure.image.alt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
          className="object-cover"
        />
        <Chip tone="soft" className="absolute left-3 top-3">
          {categoryLabels[procedure.category]}
        </Chip>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-3 pt-5">
        <h3 id={titleId} className="font-serif text-2xl leading-snug text-wine">
          {procedure.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed">{procedure.summary}</p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-sand/60 pt-4">
          <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-gold">
            <Clock aria-hidden className="size-4" />
            {procedure.durationLabel}
          </p>
          <OpenBookingButton
            procedure={procedure}
            variant="ghost"
            className="px-0"
            trailingIcon={<ArrowUpRight aria-hidden className="size-4" />}
            aria-label={`Saiba mais e agende: ${procedure.title}`}
          >
            Saiba mais
          </OpenBookingButton>
        </div>
      </div>
    </article>
  );
}
