"use client";

import { motion } from "framer-motion";
import {
  ArrowRightLeft,
  Globe,
  GraduationCap,
  TrendingUp,
  MessageSquareText,
  Compass,
} from "lucide-react";
import { audienceCards } from "@/lib/content";
import FadeUp from "./FadeUp";

const icons = [ArrowRightLeft, Globe, GraduationCap, TrendingUp, MessageSquareText, Compass];

export default function WhoItsFor() {
  return (
    <section id="who-its-for" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <FadeUp className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Feito para onde você está agora
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-navy-deep sm:text-4xl">
            Para Quem É Esta Mentoria
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Onde você estiver na sua carreira em tecnologia, a orientação certa
            muda tudo. Encontre o caminho que combina com seu objetivo atual.
          </p>
        </FadeUp>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audienceCards.map((card, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: (i % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl border border-line bg-white p-7 shadow-[0_2px_16px_-8px_rgba(36,58,82,0.12)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-16px_rgba(36,58,82,0.25)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-paper-2 text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-paper">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-display text-xl text-navy-deep">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
