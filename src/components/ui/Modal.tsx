"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "./icons";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** id do elemento que dá nome ao diálogo. */
  labelledBy: string;
  children: ReactNode;
}

/**
 * Modal baseado no <dialog> nativo: foco preso, ESC e backdrop já tratados pelo navegador.
 */
export function Modal({ open, onClose, labelledBy, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-hidden rounded-[2rem] bg-cream p-0 text-body shadow-2xl backdrop:bg-wine-deep/60 backdrop:backdrop-blur-sm open:flex open:flex-col"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar"
        className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-cream/95 text-wine shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine"
      >
        <X aria-hidden className="size-5" />
      </button>
      {children}
    </dialog>
  );
}
