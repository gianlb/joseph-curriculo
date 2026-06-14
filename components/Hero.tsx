"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper grain">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-32 pb-20 md:grid-cols-2 md:gap-16 md:px-10 md:pt-40 md:pb-28 lg:px-16">
        {/* Left: text */}
        <div className="order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-1.5 text-sm font-medium text-ink-soft shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-copper" />
            Mentoria de Carreira
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="text-4xl font-semibold leading-[1.12] text-navy-deep sm:text-5xl lg:text-[3.4rem]"
          >
            Acelere sua Carreira em{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">Tech</span>
              <CircleAnnotation />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
            className="mt-7 max-w-md text-lg leading-relaxed text-ink-soft"
          >
            Mentoria personalizada para ajudar profissionais a entrar, crescer
            e se destacar na indústria de tecnologia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="https://wa.me/00000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-paper shadow-[0_8px_24px_-8px_rgba(53,80,109,0.55)] transition-all duration-300 hover:bg-navy-deep hover:shadow-[0_10px_28px_-6px_rgba(53,80,109,0.6)]"
            >
              Agendar Sessão
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-7 py-3.5 text-sm font-semibold text-navy-deep transition-colors duration-300 hover:border-navy/40 hover:bg-white/60"
            >
              Saiba Mais
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-14 flex items-center gap-8 border-t border-line pt-8 text-sm text-ink-soft"
          >
            <Stat value="500+" label="Profissionais mentorados" />
            <Stat value="92%" label="Relataram progresso na carreira" />
            <Stat value="12+" label="Anos de experiência" />
          </motion.div>
        </div>

        {/* Right: image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="order-1 md:order-2"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-navy-deep/5 shadow-[0_30px_80px_-30px_rgba(36,58,82,0.45)] sm:aspect-[5/6]">
            <Image
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1400&auto=format&fit=crop"
              alt="Profissional de tecnologia trabalhando remotamente em um notebook"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/30 via-transparent to-transparent" />
          </div>

          {/* Floating card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="relative -mt-12 ml-6 hidden max-w-[14rem] rounded-2xl border border-line bg-white/95 p-4 shadow-xl backdrop-blur sm:block lg:-mt-16 lg:ml-10"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-copper">
              Próximo horário
            </p>
            <p className="mt-1 font-display text-lg text-navy-deep">
              Sessão de Descoberta
            </p>
            <p className="mt-1 text-sm text-ink-soft">30 minutos, sem custo</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl text-navy-deep">{value}</p>
      <p className="mt-0.5 text-xs leading-snug text-ink-soft sm:text-sm">{label}</p>
    </div>
  );
}

/**
 * Hand-drawn circle annotation, drawn with SVG path animation on load.
 * Designed to look like a marker stroke circling the highlighted phrase.
 */
function CircleAnnotation() {
  return (
    <svg
      viewBox="0 0 200 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-x-4 -inset-y-3 -z-0 h-[calc(100%+1.6rem)] w-[calc(100%+2rem)] sm:-inset-x-5 sm:-inset-y-4 sm:h-[calc(100%+2rem)] sm:w-[calc(100%+2.5rem)]"
      aria-hidden="true"
    >
      <motion.path
        d="M16,52 C12,26 46,8 100,7 C156,6 192,22 188,52 C184,82 146,94 98,94 C48,94 10,80 14,54"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth="5"
        strokeLinecap="round"
        style={{ pathLength: 1 }}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: "easeInOut", delay: 0.6 }}
      />
    </svg>
  );
}
