"use client";

import { useMemo, useState } from "react";
import { FilterChip } from "@/components/ui/Chip";
import { concernLabels, concernOrder } from "@/data/procedures";
import type { Procedure, ProcedureConcern } from "@/domain/types";
import { ProcedureCard } from "./ProcedureCard";

type Filter = "todos" | ProcedureConcern;

interface ProcedureCatalogProps {
  procedures: readonly Procedure[];
}

export function ProcedureCatalog({ procedures }: ProcedureCatalogProps) {
  const [filter, setFilter] = useState<Filter>("todos");

  const visible = useMemo(
    () => (filter === "todos" ? procedures : procedures.filter((p) => p.concerns.includes(filter))),
    [filter, procedures],
  );

  return (
    <>
      <div role="group" aria-label="Filtrar por necessidade" className="flex flex-wrap justify-center gap-3">
        <FilterChip selected={filter === "todos"} onClick={() => setFilter("todos")}>
          Todos
        </FilterChip>
        {concernOrder.map((concern) => (
          <FilterChip key={concern} selected={filter === concern} onClick={() => setFilter(concern)}>
            {concernLabels[concern]}
          </FilterChip>
        ))}
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((procedure) => (
          <li key={procedure.id}>
            <ProcedureCard procedure={procedure} />
          </li>
        ))}
      </ul>
    </>
  );
}
