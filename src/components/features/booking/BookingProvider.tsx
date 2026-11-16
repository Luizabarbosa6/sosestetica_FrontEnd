"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Modal } from "@/components/ui/Modal";
import type { Procedure } from "@/domain/types";
import { BOOKING_TITLE_ID, BookingDialogContent } from "./BookingDialogContent";

interface BookingContextValue {
  openBooking: (procedure: Procedure) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

/** Mantém um único modal de detalhes + agendamento para a página inteira. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [procedure, setProcedure] = useState<Procedure | null>(null);

  const openBooking = useCallback((next: Procedure) => setProcedure(next), []);
  const closeBooking = useCallback(() => setProcedure(null), []);
  const value = useMemo(() => ({ openBooking, closeBooking }), [openBooking, closeBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <Modal open={procedure !== null} onClose={closeBooking} labelledBy={BOOKING_TITLE_ID}>
        {procedure ? <BookingDialogContent key={procedure.id} procedure={procedure} /> : null}
      </Modal>
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking deve ser usado dentro de <BookingProvider />");
  return context;
}
