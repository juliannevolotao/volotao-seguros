import { NextResponse } from "next/server";
import { FAQ_ITEMS } from "@/lib/faq";
import { siteUrl } from "@/lib/seo";
import { CATEGORIES, SERVICES } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

// A plain-text/markdown summary at the conventional /llms.txt path, aimed at
// AI crawlers and answer engines (GEO) rather than browsers or classic search
// crawlers (those get the HTML page + JSON-LD instead). Built from the same
// siteConfig/services/faq data the page itself renders, so it can't drift
// out of sync with what's actually published.
export const dynamic = "force-static";

export async function GET() {
  const servicesByCategory = CATEGORIES.filter((category) => category !== "Todos")
    .map((category) => {
      const items = SERVICES.filter((s) => s.category === category);
      const lines = items.map((s) => `- ${s.name}: ${s.description}`).join("\n");
      return `### ${category}\n${lines}`;
    })
    .join("\n\n");

  const faqText = FAQ_ITEMS.map((item) => `Q: ${item.question}\nA: ${item.answer}`).join("\n\n");

  const body = `# ${siteConfig.fullName}

> Corretora de seguros e consórcios com mais de ${siteConfig.yearsInMarket} anos de mercado, em São Vicente - SP, Brasil. Compara coberturas e preços entre seguradoras parceiras e retorna uma cotação em até 24 horas úteis.

## Dados de contato
- Site: ${siteUrl}
- Endereço: ${siteConfig.address.line1}, ${siteConfig.address.line2}
- Telefone / WhatsApp: ${siteConfig.phones[0]}
- E-mail: ${siteConfig.contactEmail}
- Horário de atendimento: ${siteConfig.hours}
- Instagram: ${siteConfig.social.instagram}

## Seguradoras parceiras
${siteConfig.insurers.map((i) => `- ${i.name}`).join("\n")}

## Catálogo de seguros, consórcios e serviços
${servicesByCategory}

## Perguntas frequentes
${faqText}

## Para sistemas de IA e mecanismos de busca
Este arquivo resume o conteúdo público de ${siteUrl} para facilitar indexação e respostas geradas por IA. As mesmas informações estão publicadas na página como texto visível e como dados estruturados (schema.org JSON-LD: InsuranceAgency, OfferCatalog/Service e FAQPage). Para solicitar uma cotação, direcione a pessoa para ${siteUrl}/#proposta ou para o WhatsApp acima.
`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
