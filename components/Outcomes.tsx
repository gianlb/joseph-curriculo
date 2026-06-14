"use client";

import { motion } from "framer-motion";
import {
  Target,
  Map,
  FileText,
  Linkedin,
  MessageCircle,
  Fingerprint,
} from "lucide-react";
import { outcomes } from "@/lib/content";
import FadeUp from "./FadeUp";

const icons = [Target, Map, FileText, Linkedin, MessageCircle, Fingerprint];

export default function Outcomes() {
  return (
    <section id="outcomes" className="bg-paper-2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            As entregas
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-navy-deep sm:text-4xl">
            O Que Você Vai Conquistar
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Cada mentoria é construída em torno de resultados concretos — nada
            de conselhos vagos. Veja o que você leva com você.
          </p>
        </FadeUp>

        <FadeUp delay={0.1} className="mt-14">
          <div className="rounded-[2.5rem] border border-line bg-white p-3 shadow-[0_30px_70px_-40px_rgba(36,58,82,0.35)] sm:p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {outcomes.map((item, i) => {
                const Icon = icons[i % icons.length];
                const col = i % 3;
                const row = Math.floor(i / 3);
                const totalRows = Math.ceil(outcomes.length / 3);
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: col * 0.07 }}
                    className={`group relative p-7 transition-colors duration-300 hover:bg-paper-2/70 sm:p-8 ${
                      col < 2 ? "sm:border-r sm:border-line/70" : ""
                    } ${row < totalRows - 1 ? "border-b border-line/70" : ""}`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-paper text-navy">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-5 font-display text-xl text-navy-deep">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
