import { media } from "@/config/media";
import type { ResultCase } from "@/domain/types";

/** Adicione novos casos aqui. Use apenas fotos com autorização de uso de imagem. */
export const resultCases: readonly ResultCase[] = [
  {
    id: "caso-1",
    title: "Região frontal e laterais",
    before: { src: media.results.case1Before, alt: "Couro cabeludo antes do tratamento" },
    after: { src: media.results.case1After, alt: "Couro cabeludo depois do tratamento" },
  },
];
