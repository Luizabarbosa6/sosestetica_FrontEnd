"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";

interface ConditionGroup {
  id: string;
  title: string;
  description: string;
  items: readonly string[];
}

interface ConditionsExplorerProps {
  groups: readonly ConditionGroup[];
  contactUrl: string;
}

function CheckIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

export function ConditionsExplorer({ groups, contactUrl }: ConditionsExplorerProps) {
  const [activeId, setActiveId] = useState(groups[0]?.id ?? "");
  const active = groups.find((group) => group.id === activeId) ?? groups[0];
  if (!active) return null;

  function selectByIndex(index: number) {
    const next = groups[(index + groups.length) % groups.length];
    setActiveId(next.id);
    document.getElementById(`condicao-tab-${next.id}`)?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectByIndex(index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectByIndex(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectByIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectByIndex(groups.length - 1);
    }
  }

  return (
    <div className="mx-auto mt-12 max-w-5xl md:mt-16">
      {/* Abas */}
      <div
        role="tablist"
        aria-label="Tipos de condição"
        style={{ "--n": groups.length } as CSSProperties}
        className="flex gap-1.5 rounded-full border border-sand/50 bg-cream/70 p-1.5 md:grid md:gap-4 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"
      >
        {groups.map((group, index) => {
          const isActive = group.id === active.id;
          return (
            <button
              key={group.id}
              id={`condicao-tab-${group.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`condicao-panel-${group.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(group.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`flex flex-1 items-center justify-center gap-4 rounded-full px-4 py-3 text-center transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine md:justify-start md:rounded-[1.75rem] md:border md:px-8 md:py-6 md:text-left ${
                isActive
                  ? "bg-wine text-cream shadow-lg shadow-wine/25 md:border-wine"
                  : "text-wine hover:bg-cream md:border-sand/50 md:bg-cream/70 md:hover:-translate-y-0.5 md:hover:shadow-md"
              }`}
            >
              <span
                aria-hidden
                className={`hidden font-serif text-4xl leading-none md:block ${isActive ? "text-sand" : "text-gold"}`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex flex-col md:items-start">
                <span className="font-serif text-sm leading-tight md:text-2xl">{group.title}</span>
                <span
                  className={`mt-1.5 hidden text-[11px] font-medium uppercase tracking-[0.15em] md:block ${
                    isActive ? "text-cream/80" : "text-mauve"
                  }`}
                >
                  {group.items.length} {group.items.length === 1 ? "condição" : "condições"}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Painel */}
      <div
        key={active.id}
        role="tabpanel"
        id={`condicao-panel-${active.id}`}
        aria-labelledby={`condicao-tab-${active.id}`}
        className="chip-in relative mt-6 overflow-hidden rounded-[2rem] border border-sand/50 bg-cream p-6 shadow-xl shadow-wine/5 md:mt-8 md:p-12"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-blush/80 blur-2xl"
        />

        <div className="relative md:grid md:grid-cols-[1fr_1.6fr] md:gap-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
              Condições tratadas
            </p>
            <h3 className="mt-3 font-serif text-2xl leading-tight text-wine md:text-4xl">{active.title}</h3>
            <span aria-hidden className="mt-5 block h-px w-12 bg-gold/60" />
            <p className="mt-5 text-sm leading-relaxed md:text-base">{active.description}</p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-0">
            {active.items.map((item, index) => (
              <li
                key={item}
                style={{ animationDelay: `${index * 60}ms` }}
                className="chip-in group flex items-center gap-3 rounded-2xl border border-sand/40 bg-blush/50 px-4 py-3.5 text-sm text-wine transition duration-300 hover:-translate-y-0.5 hover:border-wine/30 hover:bg-blush hover:shadow-md"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-wine/10 text-wine transition-colors duration-300 group-hover:bg-wine group-hover:text-cream">
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Convite */}
      <div className="mt-10 flex flex-col items-center gap-4 text-center">
        <p className="max-w-md text-sm leading-relaxed">
          Não sabe em qual caso você se encaixa? A avaliação individual descobre a causa antes de indicar
          qualquer tratamento.
        </p>
        <a
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-full bg-wine px-7 py-3 text-sm font-medium text-cream transition hover:bg-wine-deep"
        >
          Agendar avaliação
        </a>
      </div>
    </div>
  );
}