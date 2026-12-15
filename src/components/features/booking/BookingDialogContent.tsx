import Image from "next/image";
import { CheckList } from "@/components/ui/CheckList";
import { Chip } from "@/components/ui/Chip";
import { Clock, Info } from "@/components/ui/icons";
import { categoryLabels } from "@/data/procedures";
import type { Procedure } from "@/domain/types";
import { BookingForm } from "./BookingForm";

export const BOOKING_TITLE_ID = "booking-title";

interface BookingDialogContentProps {
  procedure: Procedure;
}

function DetailBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">{title}</h3>
      {children}
    </section>
  );
}

export function BookingDialogContent({ procedure }: BookingDialogContentProps) {
  return (
    <div className="flex min-h-0 flex-auto flex-col">
      <div className="min-h-0 flex-auto overflow-y-auto overscroll-contain">
        <div className="relative aspect-video w-full bg-blush">
          <Image
            src={procedure.image.src}
            alt={procedure.image.alt}
            fill
            sizes="(min-width: 672px) 672px, 100vw"
            className="object-cover"
          />
          <Chip tone="soft" className="absolute left-4 top-4">
            {categoryLabels[procedure.category]}
          </Chip>
        </div>

        <div className="space-y-7 px-6 py-7 md:px-8">
          <header>
            <h2 id={BOOKING_TITLE_ID} className="font-serif text-3xl leading-tight text-wine">
              {procedure.title}
            </h2>
            <p className="mt-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold">
              <Clock aria-hidden className="size-4" />
              {procedure.durationLabel}
            </p>
          </header>

          <p className="leading-relaxed">{procedure.description}</p>

          <DetailBlock title="O que inclui">
            <CheckList items={procedure.includes} />
          </DetailBlock>

          {procedure.goodToKnow?.length ? (
            <DetailBlock title="Bom saber">
              <ul className="space-y-3">
                {procedure.goodToKnow.map((note) => (
                  <li key={note} className="flex items-start gap-3 text-sm leading-relaxed">
                    <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </DetailBlock>
          ) : null}
        </div>
      </div>

      <div className="shrink-0 border-t border-sand/60 bg-blush px-6 py-5 md:px-8">
        <BookingForm procedure={procedure} />
      </div>
    </div>
  );
}