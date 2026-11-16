"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import type { Procedure } from "@/domain/types";
import { MAX_NAME_LENGTH, validateClientName } from "@/lib/validation";
import { getBookingUrl } from "@/services/contact";

interface BookingFormProps {
  procedure: Procedure;
}

/** Pede o nome da pessoa e abre o WhatsApp com a mensagem de agendamento pronta. */
export function BookingForm({ procedure }: BookingFormProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateClientName(name);

    if (!result.valid) {
      setError(result.message);
      inputRef.current?.focus();
      return;
    }

    setError(null);
    const url = getBookingUrl({ clientName: result.value, procedureTitle: procedure.title });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor={inputId} className="block text-sm font-medium text-wine">
          Qual é o seu nome?
        </label>
        <input
          ref={inputRef}
          id={inputId}
          name="name"
          type="text"
          autoComplete="given-name"
          maxLength={MAX_NAME_LENGTH + 20}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (error) setError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          placeholder="Digite seu nome"
          className="mt-2 block min-h-12 w-full rounded-2xl border border-wine/25 bg-cream px-4 text-base text-wine-deep placeholder:text-rose focus:border-wine focus:outline-2 focus:outline-offset-2 focus:outline-wine aria-[invalid=true]:border-wine-deep"
        />
        {error ? (
          <p id={errorId} role="alert" className="mt-2 text-sm font-medium text-wine-deep">
            {error}
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" fullWidth leadingIcon={<WhatsAppIcon aria-hidden className="size-4" />}>
        Agendar pelo WhatsApp
      </Button>
      <p className="text-center text-xs text-mauve">
        Vamos abrir o WhatsApp com a mensagem já pronta para: {procedure.title}.
      </p>
    </form>
  );
}
