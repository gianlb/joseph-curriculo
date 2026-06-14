"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import FadeUp from "./FadeUp";

const achievements = [
  { value: "12+", label: "Anos em recrutamento e liderança em tech" },
  { value: "500+", label: "Profissionais mentorados" },
  { value: "30+", label: "Empresas que contrataram dessa rede" },
  { value: "92%", label: "Relataram progresso real na carreira" },
];

const companies = ["Google", "Stripe", "Spotify", "Shopify", "Meta", "Atlassian"];

export default function AboutMentor() {
  return (
    <section id="about" className="bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-[0.85fr_1fr] md:gap-16 md:px-10 lg:px-16">
        <FadeUp className="relative">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-30px_rgba(36,58,82,0.4)]">
            <Image
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1200&auto=format&fit=crop"
              alt="Retrato do mentor de carreira"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute -bottom-8 -right-4 max-w-[15rem] rounded-2xl border border-line bg-white p-5 shadow-xl sm:-right-10"
          >
            <p className="font-display text-2xl text-navy-deep">12+ anos</p>
            <p className="mt-1 text-sm text-ink-soft">
              Orientando profissionais em carreiras de tecnologia, do primeiro emprego à liderança.
            </p>
          </motion.div>
        </FadeUp>

        <div>
          <FadeUp>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
              Sobre o mentor
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-navy-deep sm:text-4xl">
              Orientação de quem já contratou, gerenciou e mentorou em escala
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Com mais de uma década liderando times de engenharia e talentos
              em empresas de tecnologia em rápido crescimento, já estive dos
              dois lados da mesa — como candidato, gestor de contratação e
              mentor. Essa mentoria condensa essa experiência em um programa
              prático, honesto e personalizado para a sua carreira.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Já trabalhei com engenheiros, designers, gerentes de produto e
              pessoas em transição de carreira de mais de 30 empresas,
              ajudando-os a esclarecer sua direção, fortalecer seu
              posicionamento e conquistar vagas que realmente os entusiasmam.
            </p>
          </FadeUp>

          <FadeUp delay={0.15} className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            {achievements.map((item) => (
              <div key={item.label}>
                <p className="font-display text-2xl text-navy-deep sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-sm leading-snug text-ink-soft">
                  {item.label}
                </p>
              </div>
            ))}
          </FadeUp>

          <FadeUp delay={0.25} className="mt-10 border-t border-line pt-8">
            <p className="text-sm font-medium text-ink-soft">
              Experiência adquirida em times de
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {companies.map((name) => (
                <span
                  key={name}
                  className="font-display text-lg text-navy-deep/70"
                >
                  {name}
                </span>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
