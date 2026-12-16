export const media = {
  hero: {
    /** Vídeo de fundo do topo: public/videos/hero.mp4 */
    video: "/videos/hero.mp4",
    /** Imagem exibida enquanto o vídeo carrega: public/images/hero-poster.* */
    poster: "/images/hero-poster.jpg",
  },
  owners: {
    /** Retrato (3:4 ou 4:5): public/images/owners/gabriela.jpg */
    gabriela: "/images/owners/gabriela.jpg",
    /** Retrato (3:4 ou 4:5): public/images/owners/suzana.jpg */
    suzana: "/images/owners/suzana.jpg",
  },
  about: "/images/about.png",
  about2: "/images/about-2.jpg",
  procedures: {
    consulta: "/images/procedures/consulta-capilar.jpg",
    programa: "/images/procedures/programa-tratamento.jpg",
    hidrica: "/images/procedures/reposicao-hidrica.jpg",
    lipidica: "/images/procedures/reposicao-lipidica.jpg",
    aminoacidos: "/images/procedures/reposicao-aminoacidos.jpg",
    corteBordado: "/images/procedures/corte-bordado.jpg",
  },
  /** Foto da seção de produtos manipulados (vertical 4:5, 1200 x 1500 px): public/images/compounded/manipulados.jpg */
  compounded: "/images/compounded/manipulados.jpg",
  story: {
    /** Foto do início do SOS Estética (faculdade / primeiros atendimentos): public/images/story/inicio.jpg */
    beginning: "/images/story/inicio.jpg",
    beginning2: "/images/story/inicio-2.jpg",
  },
  spaDay: "/images/spa-day.jpg",
  results: {
    case1Before: "/images/results/antes.png",
    case1After: "/images/results/depois.png",
  },
} as const;