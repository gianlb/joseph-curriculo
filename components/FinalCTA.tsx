"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="px-4 py-4 sm:px-6 sm:py-6 md:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-navy px-8 py-20 text-center sm:px-16 sm:py-28"
      >
        {/* Decorative background circle echoing hero annotation */}
        <svg
          viewBox="0 0 400 400"
          className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] opacity-[0.07]"
          aria-hidden="true"
        >
          <circle cx="200" cy="200" r="180" fill="none" stroke="#F7F6F3" strokeWidth="2" />
          <circle cx="200" cy="200" r="130" fill="none" stroke="#F7F6F3" strokeWidth="1" />
        </svg>

        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper-soft">
          Seu próximo capítulo começa aqui
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold text-paper sm:text-4xl lg:text-5xl">
          Pronto para Dar o Próximo Passo?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-paper/75">
          Invista no seu futuro profissional com uma orientação personalizada
          para acelerar sua carreira.
        </p>

        <div className="mt-10">
          <a
            href="https://wa.me/+5511963991859"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-paper px-9 py-4 text-base font-semibold text-navy-deep shadow-[0_12px_30px_-8px_rgba(0,0,0,0.35)] transition-all duration-300 hover:bg-copper-soft"
          >
            Agendar Sua Sessão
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
        </div>
      </motion.div>
    </section>
  );
}
