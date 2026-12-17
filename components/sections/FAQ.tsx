import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ_ITEMS } from "@/lib/faq";

export function FAQ() {
  return (
    <section id="duvidas" className="mx-auto max-w-[1180px] px-5 py-[clamp(52px,7vw,88px)]">
      <Reveal>
        <span className="text-[12.5px] font-bold tracking-[.16em] text-brand-600">
          PERGUNTAS FREQUENTES
        </span>
        <h2 className="mt-3.5 text-[clamp(28px,3.6vw,40px)] font-extrabold tracking-tight text-[#0F2138]">
          Dúvidas comuns sobre cotação, seguradoras e sinistro
        </h2>
      </Reveal>

      <div className="mt-7 flex flex-col gap-3">
        {FAQ_ITEMS.map((item, i) => (
          <Reveal key={item.question} delay={(i % 6) * 60} y={14}>
            <details className="group rounded-2xl border border-ink-200 bg-white open:border-brand-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-[clamp(18px,2.6vw,24px)] py-[18px] text-[16px] font-bold text-ink-950 [&::-webkit-details-marker]:hidden">
                {item.question}
                <Icon
                  name="chevronDown"
                  size={20}
                  strokeWidth={2.2}
                  className="shrink-0 text-brand-600 transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="px-[clamp(18px,2.6vw,24px)] pb-[18px] text-[15px] leading-relaxed text-ink-700">
                {item.answer}
              </p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
