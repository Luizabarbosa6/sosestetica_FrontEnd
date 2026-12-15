export interface ImageAsset {
  src: string;
  alt: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export type ProcedureCategory = "consulta" | "programa" | "avulso" | "spa-day";

export type ProcedureConcern = "queda" | "couro-cabeludo" | "fios";

export interface Procedure {
  id: string;
  title: string;
  category: ProcedureCategory;
  /** Texto curto exibido no card. */
  summary: string;
  /** Texto completo exibido no modal. */
  description: string;
  /** Texto livre: "1h30 (média)", "Sob agendamento"... */
  durationLabel: string;
  image: ImageAsset;
  concerns: readonly ProcedureConcern[];
  includes: readonly string[];
  goodToKnow?: readonly string[];
}

export type Owner = {
  name: string;
  role: string;
  instagram?: string;
  image?: string; // ex.: "/images/owners/gabriela.jpg"
};

export interface ConditionGroup {
  id: string;
  title: string;
  description: string;
  items: readonly string[];
}

export interface Courtesy {
  id: string;
  title: string;
  description: string;
}

export type CompoundedProductId = "shampoos" | "locoes" | "tonicos" | "nutricosmeticos";

export interface CompoundedProduct {
  id: CompoundedProductId;
  title: string;
  description: string;
}

export interface ResultCase {
  id: string;
  title: string;
  before: ImageAsset;
  after: ImageAsset;
}
