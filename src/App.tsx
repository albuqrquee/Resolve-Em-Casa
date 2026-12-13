import { useState } from 'react';
import {
  BookOpen,
  Box,
  Camera,
  Check,
  ChevronDown,
  GraduationCap,
  Ruler,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Siren,
  Wrench,
} from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import { CtaButton } from './components/CtaButton';
import { GuaranteeBlock } from './components/GuaranteeBlock';
import { InfoModal, type FooterModalType } from './components/InfoModal';
import { MascotFrame } from './components/MascotFrame';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Workshop3DModal } from './components/Workshop3DModal';
import {
  MODEL_CATALOG,
  MODEL_CATEGORIES,
  type ModelCategory,
  type ModelId,
} from './three/models/index';
import {
  APP_FEATURES,
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  MASCOT_IMAGES,
  PRICE_INCLUDES,
  type AppFeature,
} from './data/landingContent';

const FEATURE_ICONS: Record<AppFeature['iconName'], typeof Camera> = {
  camera: Camera,
  shoppingCart: ShoppingCart,
  siren: Siren,
  bookOpen: BookOpen,
  graduationCap: GraduationCap,
  wrench: Wrench,
  shieldAlert: ShieldAlert,
  ruler: Ruler,
};

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [modalType, setModalType] = useState<FooterModalType>(null);
  const [is3DOpen, setIs3DOpen] = useState(false);
  const [initial3DModel, setInitial3DModel] = useState<ModelId>('shower');
  const [catalogCategory, setCatalogCategory] = useState<ModelCategory>('destaques');

  const open3DWorkshop = (model: ModelId = 'shower') => {
    setInitial3DModel(model);
    setIs3DOpen(true);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A1428] text-white">
      {/* Topo fixo simples (3 zonas, compacto para mobile <= 64px) */}
      <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#0A1428]/98">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
          <a
            href="#inicio"
            className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-xl"
          >
            Resolve em Casa
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex"
          >
            <a
              href="#o-que-tem"
              className="transition-colors hover:text-white hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              O que tem
            </a>
            <a
              href="#depoimentos"
              className="transition-colors hover:text-white hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Depoimentos
            </a>
            <a
              href="#como-funciona"
              className="transition-colors hover:text-white hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Como funciona
            </a>
            <a
              href="#preco"
              className="transition-colors hover:text-white hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Preço
            </a>
            <a
              href="#duvidas"
              className="transition-colors hover:text-white hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Dúvidas
            </a>
          </nav>

          <div className="shrink-0">
            <CtaButton label="Quero acessar" size="sm" />
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero (Bloco azul royal #102E63 fiel ao app) */}
        <section id="inicio" className="bg-[#0A1428] py-8 sm:py-12 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-8 rounded-3xl bg-gradient-to-br from-[#102E63] to-[#0B224B] p-6 shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
              <div className="lg:col-span-6">
                <h1 className="text-[clamp(2.15rem,4.5vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-white [text-wrap:balance]">
                  Sua mulher pediu.{' '}
                  <span className="text-[#FBBF24]">Você resolve.</span>
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  Aprenda a resolver reparos em casa passo a passo, sem chamar marido de aluguel para
                  tudo.
                </p>

                <div className="mt-7">
                  <CtaButton label="Quero resolver em casa — R$ 14,90" fullWidth />
                </div>

                <motion.ul
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 flex flex-col gap-2 text-sm font-medium text-slate-200 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2"
                >
                  <li className="flex items-center gap-2 transition-transform duration-150 ease-out hover:translate-x-0.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                    <span>Acesso imediato após o pagamento</span>
                  </li>
                  <li className="flex items-center gap-2 transition-transform duration-150 ease-out hover:translate-x-0.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                    <span>Passo a passo no celular</span>
                  </li>
                  <li className="flex items-center gap-2 transition-transform duration-150 ease-out hover:translate-x-0.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                    <span>Sem mensalidade escondida</span>
                  </li>
                </motion.ul>
              </div>

              <div className="lg:col-span-6">
                <MascotFrame
                  src={MASCOT_IMAGES.hero.src}
                  alt={MASCOT_IMAGES.hero.alt}
                  aspectClass="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3]"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. O Problema */}
        <section className="bg-[#0D192F] py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <MascotFrame
                src={MASCOT_IMAGES.shower.src}
                alt={MASCOT_IMAGES.shower.alt}
                aspectClass="aspect-[3/2]"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
                “Amor, o chuveiro queimou.{' '}
                <span className="text-[#FBBF24]">Você troca?</span>”
              </h2>

              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                <p>
                  Você responde “claro, deixa comigo” com a maior confiança do mundo. Aí entra no
                  banheiro, encara os fios no teto e percebe que não faz ideia de como abrir o
                  chuveiro — nem qual resistência comprar.
                </p>
                <p>
                  Em vez de pagar caro por uma visita rápida ou voltar três vezes da loja de
                  material, você abre o celular. O guia mostra qual registro ou disjuntor desligar
                  primeiro e conduz cada etapa com segurança.
                </p>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => open3DWorkshop('shower')}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#102E63] px-4 py-2 text-sm font-semibold text-[#FBBF24] ring-1 ring-white/15 transition-colors hover:bg-[#173E82] focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                >
                  <Box className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ver chuveiro e resistência em 3D</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. O que tem dentro do app */}
        <section id="o-que-tem" className="bg-[#0A1428] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
                  O que tem dentro do app
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
                  Tudo direto no celular, com linguagem simples, pouca tela para ler e foco em
                  resolver sem erro.
                </p>
              </div>

              <div className="lg:col-span-7">
                <MascotFrame
                  src={MASCOT_IMAGES.appOverview.src}
                  alt={MASCOT_IMAGES.appOverview.alt}
                  aspectClass="aspect-[16/9] sm:aspect-[21/9]"
                />
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {APP_FEATURES.map((feature, index) => {
                const Icon = FEATURE_ICONS[feature.iconName];
                return (
                  <motion.article
                    key={feature.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.32,
                      delay: Math.min(index * 0.04, 0.2),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex flex-col rounded-2xl bg-[#0F1E38] p-5 shadow-md shadow-black/20 ring-1 ring-white/10 transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:ring-[#FBBF24]/45"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102E63] ring-1 ring-white/10 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      <Icon className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">{feature.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {feature.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            {/* Chamada para a Oficina 3D Interativa (todas as 15 peças por categoria) */}
            <div className="mt-8 rounded-2xl bg-gradient-to-br from-[#102E63] to-[#0D1E3D] p-6 shadow-lg shadow-black/25 ring-1 ring-white/15 sm:p-7">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#FBBF24]">
                    <Box className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Oficina 3D Interativa</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">
                    Explore as peças e ferramentas por dentro em 3D
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    Escolha uma categoria abaixo e clique em qualquer peça para girar em 360°,
                    aproximar detalhes e abrir a vista explodida.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#0A1428] p-1 ring-1 ring-white/10">
                  {MODEL_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCatalogCategory(cat.id)}
                      className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        catalogCategory === cat.id
                          ? 'bg-[#E85A0C] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {MODEL_CATALOG.filter((item) => item.category === catalogCategory).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => open3DWorkshop(item.id)}
                    className="group flex flex-col items-start rounded-xl bg-[#0A1428]/85 p-4 text-left ring-1 ring-white/10 transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:ring-[#FBBF24]/50 focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-white group-hover:text-[#FBBF24]">
                        {item.name}
                      </span>
                      <Box className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                    </div>
                    <span className="mt-1 text-xs leading-relaxed text-slate-300">
                      {item.shortNote}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Destaque TV na Parede */}
        <section className="bg-[#0D192F] py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
                Pendurar a TV, desentupir a pia, trocar a resistência.{' '}
                <span className="text-[#FBBF24]">Você aprende uma vez e resolve para sempre.</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Você ganha confiança para cuidar da casa no dia a dia — e conta com o Termômetro de
                Risco para saber quando o serviço é seguro ou quando vale chamar um profissional.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <CtaButton label="Quero resolver em casa — R$ 14,90" fullWidth />
                <button
                  type="button"
                  onClick={() => open3DWorkshop('tvMount')}
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-[#0A1428] px-4 py-3 text-sm font-semibold text-[#FBBF24] ring-1 ring-white/15 transition-colors hover:bg-[#102E63] focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                >
                  <Box className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ver suporte de TV em 3D</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MascotFrame
                src={MASCOT_IMAGES.tvMount.src}
                alt={MASCOT_IMAGES.tvMount.alt}
                aspectClass="aspect-[3/2]"
              />
            </div>
          </div>
        </section>

        {/* 5. Depoimentos de clientes satisfeitos */}
        <TestimonialsSection />

        {/* 6. Como funciona (3 passos) */}
        <section id="como-funciona" className="bg-[#0D192F] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
                Como funciona em 3 passos
              </h2>
              <p className="mt-3 text-base text-slate-300 sm:text-lg">
                Você paga antes no checkout seguro e já entra no app com tudo liberado.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.32,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-2xl bg-[#0F1E38] p-6 shadow-md shadow-black/20 ring-1 ring-white/10 transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:ring-[#FBBF24]/45"
                >
                  <span className="font-display text-2xl font-extrabold text-[#FBBF24] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Preço (Cartão único) */}
        <section id="preco" className="bg-[#0A1428] py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <h2 className="mx-auto max-w-2xl text-2xl leading-tight font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
                Menos do que uma visita de marido de aluguel
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-slate-300 sm:text-lg">
                Uma única compra libera o app inteiro no seu celular, sem cobrança lá dentro.
              </p>
            </div>

            <div className="mx-auto mt-9 max-w-lg rounded-3xl bg-gradient-to-br from-[#102E63] to-[#0C214A] p-6 text-white shadow-2xl shadow-black/40 ring-1 ring-white/15 sm:p-8">
              <div className="border-b border-white/15 pb-6">
                <p className="text-sm font-semibold text-slate-200">
                  Acesso completo · Pagamento único
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-[#FBBF24] tabular-nums sm:text-5xl">
                    R$ 14,90
                  </span>
                  <span className="text-sm font-medium text-slate-200">tudo liberado</span>
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-100 sm:text-base">
                {PRICE_INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <CtaButton label="Quero acessar — R$ 14,90" className="w-full" />
              </div>

              <p className="mt-4 text-center text-xs text-slate-300">
                Pagamento processado na Cakto · Acesso enviado no e-mail · 7 dias de garantia
              </p>
            </div>

            <GuaranteeBlock />
          </div>
        </section>

        {/* 8. Perguntas frequentes */}
        <section id="duvidas" className="bg-[#0D192F] py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-center text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-3xl">
              Perguntas frequentes
            </h2>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left font-semibold text-white transition-colors hover:text-[#FBBF24] focus-visible:outline-2 focus-visible:outline-[#FBBF24]"
                    >
                      <span className="text-base sm:text-lg">{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#FBBF24]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. Chamada final */}
        <section className="bg-[#0A1428] py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <MascotFrame
                src={MASCOT_IMAGES.finalThumbsUp.src}
                alt={MASCOT_IMAGES.finalThumbsUp.alt}
                aspectClass="aspect-[3/2]"
              />
            </div>

            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#FBBF24]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Segurança em cada passo</span>
              </div>

              <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
                Comente QUERO ou garanta agora o seu acesso
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Chega de travar no primeiro chuveiro queimado ou gastar caro por um reparo simples.
                Tenha o guia pronto no bolso por R$ 14,90.
              </p>

              <div className="mt-7">
                <CtaButton label="Quero resolver em casa — R$ 14,90" fullWidth />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé simples */}
      <footer className="border-t border-white/10 bg-[#0D192F] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-300 sm:flex-row sm:px-6">
          <span className="font-display font-bold text-white">Resolve em Casa</span>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setModalType('suporte')}
              className="min-h-[40px] transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Suporte
            </button>
            <button
              type="button"
              onClick={() => setModalType('termos')}
              className="min-h-[40px] transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Termos de uso
            </button>
          </div>
        </div>
      </footer>

      <InfoModal type={modalType} onClose={() => setModalType(null)} />
      <Workshop3DModal
        isOpen={is3DOpen}
        initialModel={initial3DModel}
        onClose={() => setIs3DOpen(false)}
      />
    </div>
    </MotionConfig>
  );
}
