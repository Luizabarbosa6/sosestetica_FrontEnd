"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/Button";
import type { Procedure } from "@/domain/types";
import { useBooking } from "./BookingProvider";

type OpenBookingButtonProps = Omit<ComponentProps<typeof Button>, "onClick"> & {
  procedure: Procedure;
};

/** Botão que abre o modal de detalhes/agendamento do procedimento informado. */
export function OpenBookingButton({ procedure, ...buttonProps }: OpenBookingButtonProps) {
  const { openBooking } = useBooking();
  return <Button {...buttonProps} onClick={() => openBooking(procedure)} />;
}
