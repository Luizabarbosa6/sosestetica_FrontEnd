/**
 * Caminhos de TODAS as mídias do site (relativos à pasta /public).
 * Para trocar um placeholder pela foto real: coloque o arquivo na pasta indicada
 * e atualize a extensão aqui (ex.: "/images/about.svg" -> "/images/about.jpg").
 */
export const media = {
  hero: {
    /** Vídeo de fundo do topo: public/videos/hero.mp4 */
    video: "/videos/hero.mp4",
    /** Imagem exibida enquanto o vídeo carrega: public/images/hero-poster.* */
    poster: "/images/hero-poster.svg",
  },
  about: "/images/about.svg",
  procedures: {
    consulta: "/images/procedures/consulta-capilar.svg",
    programa: "/images/procedures/programa-tratamento.svg",
    hidrica: "/images/procedures/reposicao-hidrica.svg",
    lipidica: "/images/procedures/reposicao-lipidica.svg",
    aminoacidos: "/images/procedures/reposicao-aminoacidos.svg",
    corteBordado: "/images/procedures/corte-bordado.svg",
  },
  spaDay: "/images/spa-day.svg",
  results: {
    case1Before: "/images/results/caso-1-antes.svg",
    case1After: "/images/results/caso-1-depois.svg",
  },
} as const;
