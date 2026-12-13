import { Quote, Star, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data/landingContent';

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="bg-[#0A1428] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
              Quem já resolveu em casa{' '}
              <span className="text-[#FBBF24]">sem chamar marido de aluguel</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
              Relatos de quem destravou os primeiros reparos simples seguindo o passo a passo no
              celular.
            </p>
          </div>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {TESTIMONIALS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.34,
                delay: Math.min(index * 0.05, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl bg-[#0F1E38] p-6 shadow-md shadow-black/25 ring-1 ring-white/10 transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:ring-[#FBBF24]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1" aria-label="Avaliação 5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#102E63] px-2.5 py-1 text-xs font-semibold text-[#FBBF24] ring-1 ring-white/10">
                    <Wrench className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.repair}</span>
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-2.5">
                  <Quote className="mt-1 h-4 w-4 shrink-0 text-[#E85A0C]" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    {item.quote}
                  </p>
                </div>
              </div>

              <footer className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102E63] font-display text-sm font-bold text-[#FBBF24] ring-1 ring-white/15"
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-white">{item.name}</p>
                  <p className="truncate text-xs text-slate-400">{item.city}</p>
                </div>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
