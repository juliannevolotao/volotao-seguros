// Falls back to the marketing domain until NEXT_PUBLIC_SITE_URL is set in
// production — set it to the real deployed domain so canonical/OG URLs,
// the sitemap and robots.txt all point at the right place.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.volotaoseguros.com.br").replace(
  /\/$/,
  ""
);

// Shared by app/layout.tsx (meta title/description, OG/Twitter) and
// app/page.tsx (JSON-LD description) so they can't drift apart.
export const siteTitle =
  "Volotão Corretora de Seguros | Seguro Auto, Saúde e Consórcio em São Vicente, Santos e Baixada Santista";
export const siteDescription =
  "Mais de 15 anos protegendo o que é importante para você. Cotação comparativa de seguro auto, seguro saúde, consórcio, seguro residencial e empresarial, com atendimento humano em São Vicente, Santos e demais cidades da Baixada Santista.";
