import { Reveal } from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/testimonials";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-amber-400" aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill={i < count ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M12 2.5l2.95 6.62 7.05.6-5.38 4.73 1.6 7.05L12 17.77l-6.22 3.73 1.6-7.05L2 9.72l7.05-.6z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="border-y border-ink-100 bg-ink-50">
      <div className="mx-auto max-w-[1180px] px-5 py-[clamp(46px,6vw,76px)]">
        <Reveal>
          <span className="text-[12.5px] font-bold tracking-[.16em] text-brand-600">
            QUEM JÁ É CLIENTE CONTA
          </span>
          <h2 className="mt-3.5 text-[clamp(24px,3vw,34px)] font-extrabold tracking-tight text-[#0F2138]">
            Avaliações reais no Google
          </h2>
        </Reveal>

        <div className="mt-[30px] grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.initials + i}
              delay={i * 90}
              y={14}
              className="flex h-full flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-[clamp(20px,2.6vw,26px)]"
            >
              <Stars count={t.rating} />
              <p className="flex-1 text-[15px] leading-relaxed text-ink-700">“{t.quote}”</p>
              <span className="text-[13.5px] font-bold text-ink-950">{t.initials}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
