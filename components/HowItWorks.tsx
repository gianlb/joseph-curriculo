"use client";

import { motion } from "framer-motion";
import { Compass, ClipboardList, Map, Users } from "lucide-react";
import { processSteps } from "@/lib/content";
import FadeUp from "./FadeUp";

const icons = [Compass, ClipboardList, Map, Users];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-paper-2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Um processo guiado
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-navy-deep sm:text-4xl">
            Como Funciona
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Um caminho simples e estruturado, da primeira conversa até um
            progresso duradouro na sua carreira.
          </p>
        </FadeUp>

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-6 top-6 hidden h-[calc(100%-3rem)] w-px bg-line lg:left-1/2 lg:top-6 lg:h-px lg:w-[calc(100%-3rem)]" />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative flex gap-5 lg:flex-col lg:gap-0"
                >
                  <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-line bg-white text-navy shadow-sm lg:h-14 lg:w-14">
                    <Icon className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={1.75} />
                  </div>

                  <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_2px_16px_-8px_rgba(36,58,82,0.1)] lg:mt-6 lg:flex-none">
                    <span className="font-mono text-xs font-medium text-copper">
                      {step.number}
                    </span>
                    <h3 className="mt-2 font-display text-xl text-navy-deep">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
