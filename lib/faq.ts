import { siteConfig } from "@/lib/site-config";

export type FaqItem = { question: string; answer: string };

// Shown verbatim in components/sections/FAQ.tsx and mirrored into the
// FAQPage JSON-LD on the homepage — keep both in sync by editing only here.
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Como funciona a cotação de seguro com a Volotão?",
    answer:
      "É simples: você preenche o formulário de proposta ou fala direto com a gente pelo WhatsApp contando o tipo de seguro que precisa. Comparamos as coberturas e preços entre as seguradoras parceiras e retornamos com uma cotação em até 24 horas úteis.",
  },
  {
    question: "Com quais seguradoras a Volotão trabalha?",
    answer: `Somos parceiros de seguradoras como ${siteConfig.insurers.map((i) => i.name).join(", ")}, o que nos permite comparar coberturas e indicar a opção mais adequada para cada perfil.`,
  },
  {
    question: "Quais tipos de seguro e consórcio a Volotão oferece?",
    answer:
      "Trabalhamos com seguro auto, seguro saúde, seguro residencial e empresarial, seguro para eletrônicos (notebook, celular), seguro viagem, seguro para bicicletas e pets, consórcio de veículos e imóveis, crédito consignado, entre outros — veja o catálogo completo na seção Serviços.",
  },
  {
    question: "Como funciona o acionamento em caso de sinistro?",
    answer:
      "Você fala diretamente com o seu corretor na Volotão, que acompanha toda a abertura e o andamento do sinistro junto à seguradora — do primeiro contato até a resolução, sem precisar lidar sozinho com a burocracia.",
  },
  {
    question: "Como funciona o consórcio sem juros?",
    answer:
      "No consórcio você se planeja para comprar um carro, imóvel ou moto sem pagar juros, apenas taxa de administração. As parcelas cabem no seu orçamento e é possível ofertar lance para antecipar a contemplação.",
  },
  {
    question: "Onde fica a Volotão e qual o horário de atendimento?",
    answer: `Estamos na ${siteConfig.address.line1}, ${siteConfig.address.line2}. O atendimento é ${siteConfig.hours.toLowerCase()}, mas você pode mandar uma mensagem pelo WhatsApp a qualquer horário que retornamos assim que possível.`,
  },
  {
    question: "A Volotão atende apenas São Vicente?",
    answer: `Não. Nossa sede fica em São Vicente, mas atendemos também ${siteConfig.serviceArea.cities.filter((c) => c !== "São Vicente").join(", ")} e demais cidades da ${siteConfig.serviceArea.region}. Fale com a gente pelo WhatsApp informando sua cidade para confirmarmos o atendimento.`,
  },
  {
    question: "Vocês fazem consórcio em Santos?",
    answer:
      "Sim. Fazemos consórcio de veículos, imóveis, motos e serviços para quem mora ou tem negócio em Santos, além de São Vicente e demais cidades da Baixada Santista. Fale com a gente pelo WhatsApp para simular o valor da parcela e as opções de grupo disponíveis.",
  },
  {
    question: "Como contratar consórcio em São Vicente com a Volotão?",
    answer:
      "É simples: fale com a gente pelo WhatsApp ou preencha o formulário de proposta informando que tem interesse em consórcio. Explicamos as opções de veículos, imóveis, motos e serviços disponíveis e ajudamos a escolher o grupo e o valor de parcela que cabem no seu orçamento.",
  },
];
