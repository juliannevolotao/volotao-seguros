import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { siteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const title = `Política de Privacidade | ${siteConfig.fullName}`;
const description =
  "Como a Volotão Corretora de Seguros coleta, usa e protege os dados pessoais enviados pelo site, em conformidade com a LGPD.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/politica-de-privacidade" },
  openGraph: { title, description, url: `${siteUrl}/politica-de-privacidade` },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-9 first:mt-0">
      <h2 className="text-[20px] font-extrabold tracking-tight text-[#0F2138]">{title}</h2>
      <div className="mt-2.5 space-y-3 text-[15px] leading-relaxed text-ink-700">{children}</div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[760px] px-5 py-[clamp(40px,6vw,72px)]">
        <span className="text-[12.5px] font-bold tracking-[.16em] text-brand-600">LGPD</span>
        <h1 className="mt-3 text-[clamp(28px,4vw,38px)] font-extrabold tracking-tight text-[#0F2138]">
          Política de Privacidade
        </h1>
        <p className="mt-2 text-sm text-ink-500">Atualizada em dezembro de 2026.</p>

        <p className="mt-6 text-[15px] leading-relaxed text-ink-700">
          Esta política explica como a {siteConfig.fullName} (CNPJ {siteConfig.cnpj}) coleta, usa,
          compartilha e protege os dados pessoais de quem visita ou preenche formulários neste
          site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
        </p>

        <Section title="1. Quem é o controlador dos dados">
          <p>
            A {siteConfig.fullName}, com sede em {siteConfig.address.line1},{" "}
            {siteConfig.address.line2}, é a controladora responsável pelo tratamento dos dados
            pessoais coletados por este site.
          </p>
        </Section>

        <Section title="2. Quais dados coletamos">
          <p>
            <strong className="text-ink-950">Dados que você nos envia diretamente:</strong> ao
            preencher o formulário de proposta ou solicitar um serviço, coletamos nome, telefone/
            WhatsApp, e-mail, o tipo de seguro de interesse e a mensagem que você escrever.
          </p>
          <p>
            <strong className="text-ink-950">Dados de navegação:</strong> quando ativado, usamos o
            Google Analytics para entender como o site é usado (páginas visitadas, dispositivo,
            origem do acesso), por meio de cookies. Você pode bloquear esses cookies nas
            configurações do seu navegador a qualquer momento, sem prejuízo ao uso do site.
          </p>
        </Section>

        <Section title="3. Para que usamos seus dados">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Entrar em contato para elaborar e enviar sua cotação de seguro ou consórcio;</li>
            <li>Dar andamento a pedidos de informação, propostas e, se contratado, sinistros;</li>
            <li>Entender e melhorar o funcionamento do site (quando o Analytics está ativo).</li>
          </ul>
        </Section>

        <Section title="4. Com quem compartilhamos">
          <p>
            Usamos a Resend (plataforma de envio de e-mail) para encaminhar o conteúdo do
            formulário de proposta ao nosso e-mail de atendimento. Quando você avança com uma
            cotação ou contratação, compartilhamos os dados necessários com a seguradora ou
            administradora de consórcio parceira escolhida, exclusivamente para esse fim. Não
            vendemos nem alugamos seus dados pessoais a terceiros.
          </p>
        </Section>

        <Section title="5. Base legal e retenção">
          <p>
            Tratamos seus dados com base no seu consentimento (ao preencher o formulário) e na
            execução de procedimentos preliminares a um contrato, a seu pedido. Mantemos os dados
            pelo tempo necessário para prestar o atendimento solicitado e cumprir obrigações legais
            e regulatórias do setor de seguros, depois os eliminamos ou anonimizamos.
          </p>
        </Section>

        <Section title="6. Seus direitos como titular dos dados">
          <p>De acordo com o art. 18 da LGPD, você pode solicitar a qualquer momento:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Confirmação de que tratamos seus dados e acesso a eles;</li>
            <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>Anonimização, bloqueio ou eliminação de dados desnecessários;</li>
            <li>Portabilidade dos dados a outro fornecedor;</li>
            <li>Informação sobre com quem compartilhamos seus dados;</li>
            <li>Revogação do consentimento e eliminação dos dados tratados com base nele.</li>
          </ul>
          <p>
            Para exercer qualquer um desses direitos, fale com a gente pelo e-mail{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="font-bold text-brand-600 hover:text-brand-800">
              {siteConfig.contactEmail}
            </a>{" "}
            ou pelo WhatsApp {siteConfig.phones[0]}.
          </p>
        </Section>

        <Section title="7. Segurança">
          <p>
            Adotamos medidas técnicas e organizacionais razoáveis para proteger seus dados contra
            acesso não autorizado, perda ou uso indevido. Nenhuma transmissão pela internet,
            porém, é totalmente livre de risco.
          </p>
        </Section>

        <Section title="8. Alterações desta política">
          <p>
            Podemos atualizar esta política para refletir mudanças legais ou no funcionamento do
            site. A data no topo desta página indica a versão mais recente.
          </p>
        </Section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
