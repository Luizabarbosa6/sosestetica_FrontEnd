import { media } from "@/config/media";
import type { Procedure, ProcedureCategory, ProcedureConcern } from "@/domain/types";

export const categoryLabels: Record<ProcedureCategory, string> = {
  consulta: "Consulta",
  programa: "Programa de tratamento",
  avulso: "Procedimento avulso",
  "spa-day": "Spa Day",
};

export const concernLabels: Record<ProcedureConcern, string> = {
  queda: "Queda e alopecias",
  "couro-cabeludo": "Couro cabeludo",
  fios: "Qualidade dos fios",
};

export const concernOrder: readonly ProcedureConcern[] = ["queda", "couro-cabeludo", "fios"];

const COURTESY_NOTE =
  "Todos os tratamentos incluem, como cortesia, massagem relaxante nos ombros, massagem nos pés e finalização capilar personalizada.";

/**
 * Catálogo de procedimentos.
 * TODO: validar descrições e durações dos avulsos com a cliente.
 */
export const procedures: readonly Procedure[] = [
  {
    id: "consulta-capilar",
    title: "Consulta capilar",
    category: "consulta",
    summary:
      "Avaliação individualizada do couro cabeludo e dos fios, com planejamento do seu tratamento.",
    description:
      "É o ponto de partida de todo cuidado. Investigamos seu histórico, avaliamos o couro cabeludo e os fios com dermatoscópio e definimos, junto com você, o melhor caminho. Você sai com orientações de cuidados em casa e, quando indicado, produtos manipulados personalizados.",
    durationLabel: "Cerca de 1h30",
    image: { src: media.procedures.consulta, alt: "Avaliação do couro cabeludo durante a consulta capilar" },
    concerns: ["queda", "couro-cabeludo", "fios"],
    includes: [
      "Anamnese e investigação do histórico capilar",
      "Avaliação do couro cabeludo e dos fios",
      "Análise com dermatoscópio",
      "Identificação das necessidades capilares",
      "Orientações de cuidados personalizados para fazer em casa",
      "Indicação de produtos manipulados personalizados",
      "Planejamento do Programa de Tratamento Capilar",
    ],
    goodToKnow: [
      "Além de avaliar e tratar, orientamos o cuidado em casa para complementar os resultados.",
    ],
  },
  {
    id: "programa-tratamento-capilar",
    title: "Programa de Tratamento Capilar",
    category: "programa",
    summary:
      "Plano personalizado, montado a partir da sua consulta, com os recursos certos para a sua necessidade.",
    description:
      "Cada programa é desenhado depois da consulta capilar, de acordo com o que foi identificado no seu couro cabeludo e nos seus fios. Combinamos tecnologias e terapias manuais para cuidar da saúde do couro cabeludo e da recuperação dos fios.",
    durationLabel: "Definida no seu plano",
    image: { src: media.procedures.programa, alt: "Aplicação de LED durante o tratamento capilar" },
    concerns: ["queda", "couro-cabeludo", "fios"],
    includes: [
      "Aplicação de LED azul",
      "Aplicação de LED vermelho",
      "Laserterapia",
      "Terapia por ILIB",
      "Blends de óleos no couro cabeludo",
      "Geloterapia",
      "Microagulhamento capilar",
      "Cosméticos de alta tecnologia",
      "Terapias manuais",
    ],
    goodToKnow: [
      "Os recursos usados variam conforme o plano definido na consulta.",
      COURTESY_NOTE,
    ],
  },
  {
    id: "reposicao-hidrica",
    title: "Reposição hídrica",
    category: "avulso",
    summary: "Procedimento avulso para devolver água à fibra capilar.",
    description:
      "Etapa voltada à reposição de água nos fios, indicada para cabelos ressecados. Pode ser feita de forma avulsa, sem necessidade de um programa completo.",
    durationLabel: "Informada no agendamento",
    image: { src: media.procedures.hidrica, alt: "Reposição hídrica nos fios" },
    concerns: ["fios"],
    includes: ["Reposição hídrica", "Massagem nos ombros e nos pés (cortesia)", "Finalização capilar personalizada (cortesia)"],
    goodToKnow: [COURTESY_NOTE],
  },
  {
    id: "reposicao-lipidica",
    title: "Reposição lipídica",
    category: "avulso",
    summary: "Procedimento avulso para repor lipídios e proteger a fibra.",
    description:
      "Etapa voltada à reposição de lipídios nos fios, ajudando a proteger a fibra capilar. Pode ser feita de forma avulsa.",
    durationLabel: "Informada no agendamento",
    image: { src: media.procedures.lipidica, alt: "Reposição lipídica nos fios" },
    concerns: ["fios"],
    includes: ["Reposição lipídica", "Massagem nos ombros e nos pés (cortesia)", "Finalização capilar personalizada (cortesia)"],
    goodToKnow: [COURTESY_NOTE],
  },
  {
    id: "reposicao-aminoacidos",
    title: "Reposição de aminoácidos",
    category: "avulso",
    summary: "Procedimento avulso para repor aminoácidos na fibra capilar.",
    description:
      "Etapa voltada à reposição de aminoácidos nos fios, indicada conforme a necessidade identificada na avaliação. Pode ser feita de forma avulsa.",
    durationLabel: "Informada no agendamento",
    image: { src: media.procedures.aminoacidos, alt: "Reposição de aminoácidos nos fios" },
    concerns: ["fios"],
    includes: ["Reposição de aminoácidos", "Massagem nos ombros e nos pés (cortesia)", "Finalização capilar personalizada (cortesia)"],
    goodToKnow: [COURTESY_NOTE],
  },
  {
    id: "corte-bordado-terapeutico",
    title: "Corte bordado terapêutico",
    category: "avulso",
    summary: "Corte feito com foco terapêutico, para cuidar das pontas e dos fios danificados.",
    description:
      "Técnica de corte com foco terapêutico, que ajuda a manter os fios com melhor aparência e a preservar o comprimento. Pode ser feita de forma avulsa.",
    durationLabel: "Informada no agendamento",
    image: { src: media.procedures.corteBordado, alt: "Corte bordado terapêutico" },
    concerns: ["fios"],
    includes: ["Corte bordado terapêutico", "Massagem nos ombros e nos pés (cortesia)", "Finalização capilar personalizada (cortesia)"],
    goodToKnow: [COURTESY_NOTE],
  },
];

/**
 * Spa Day: exibido em seção própria (não entra nos filtros do catálogo).
 * TODO: confirmar com a cliente se o Spa Day segue ativo e o que inclui hoje.
 */
export const spaDay: Procedure = {
  id: "spa-day",
  title: "Spa Day",
  category: "spa-day",
  summary: "Um dia inteiro para relaxar, renovar e revitalizar.",
  description:
    "Uma experiência contínua de cuidado, que une massagem relaxante, terapia capilar e finalização. Ideal para presentear, comemorar ou simplesmente cuidar de você.",
  durationLabel: "Cerca de 1h50",
  image: { src: media.spaDay, alt: "Ambiente de Spa Day com toalhas, eucalipto e chá" },
  concerns: [],
  includes: [
    "Massagem relaxante com pedras quentes e ventosaterapia",
    "Reposição hídrica nos fios ativada com LED azul",
    "Massagem nos ombros e nos pés",
    "Finalização capilar",
  ],
  goodToKnow: [
    "A ventosaterapia pode deixar marcas temporárias na pele. Avise a equipe se tiver alguma restrição.",
  ],
};

export const spaDaySteps = [
  { label: "Relaxe", text: "Massagem relaxante com pedras quentes e ventosaterapia" },
  { label: "Renove", text: "Reposição hídrica nos fios com LED azul" },
  { label: "Revitalize", text: "Massagem nos ombros e pés e finalização capilar" },
] as const;
