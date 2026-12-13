import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CtaButton } from './CtaButton';

export function GuaranteeBlock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group mx-auto mt-8 max-w-2xl rounded-3xl bg-[#0A1428] p-6 shadow-xl shadow-black/30 ring-1 ring-[#FBBF24]/30 transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:ring-[#FBBF24]/60 sm:p-8"
    >
      <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
        {/* Selo visual da garantia de 7 dias */}
        <div
          className="relative flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#102E63] to-[#0B2046] shadow-inner ring-1 ring-[#FBBF24]/50 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          aria-hidden="true"
        >
          <ShieldCheck className="h-6 w-6 text-[#FBBF24]" />
          <span className="mt-1 font-display text-2xl leading-none font-extrabold text-white tabular-nums">
            7 dias
          </span>
          <span className="mt-1 text-[11px] font-semibold tracking-wide text-[#FBBF24]">
            100% de volta
          </span>
        </div>

        <div className="flex-1">
          <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Garantia incondicional de 7 dias
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
            Acesse o Resolve em Casa, teste o scanner, os guias e as ferramentas no seu celular. Se
            dentro de 7 dias você não ficar satisfeito por qualquer motivo, devolvemos{' '}
            <strong className="font-semibold text-white">100% dos R$ 14,90</strong> direto pela
            Cakto — sem perguntas e sem burocracia.
          </p>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium text-slate-400">
              Risco zero <span aria-hidden="true">·</span> Devolução integral do valor
            </p>
            <CtaButton label="Testar sem risco — R$ 14,90" size="sm" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
