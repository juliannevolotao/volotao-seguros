export type Testimonial = { initials: string; rating: number; quote: string };

// Real Google reviews, names reduced to initials for privacy. Keep this list
// to quotes we have the full, exact text for — never paraphrase or complete
// a review that was cut off in the source screenshot.
export const TESTIMONIALS: Testimonial[] = [
  {
    initials: "L.V.",
    rating: 5,
    quote:
      "Tive uma ótima experiência com a corretora, principalmente pelo atendimento do Fabiano, demonstrou muito conhecimento, encontrou a melhor opção para o que eu precisava e conduziu tudo com total transparência e agilidade. Nota 10!",
  },
  {
    initials: "J.",
    rating: 5,
    quote:
      "Ótima corretora de seguros! Sempre que preciso, o Fabiano me dá todo o suporte. Renovo meus seguros com a Volotão há anos e recomendo demais.",
  },
  {
    initials: "P.O.",
    rating: 5,
    quote:
      "Desde que adquiri meu último carro, venho fazendo seguros com essa corretora que oferece excelência em seus serviços.",
  },
];
