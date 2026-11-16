import type { ConditionGroup } from "@/domain/types";

export const conditionGroups: readonly ConditionGroup[] = [
  {
    id: "couro-cabeludo",
    title: "Couro cabeludo",
    description: "Condições que afetam a saúde da pele do couro cabeludo.",
    items: [
      "Dermatite seborreica",
      "Psoríase",
      "Seborreia (oleosidade excessiva)",
      "Caspa",
      "Inflamação no couro cabeludo",
      "Sensibilidade no couro cabeludo",
      "Acne no couro cabeludo",
    ],
  },
  {
    id: "queda",
    title: "Queda e perda capilar",
    description: "Alterações relacionadas à queda e à perda de cabelo.",
    items: ["Eflúvio telógeno", "Alopecias capilares"],
  },
];
