"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import FadeUp from "./FadeUp";

/**
 * Placeholder screenshots. Replace each `src` with real screenshots
 * (e.g. messages from mentees, LinkedIn posts, offer letters).
 * Recommended: upload images to /public/screenshots and reference
 * them as "/screenshots/nome-do-arquivo.png".
 */
const screenshots = [
  { src: "/screenshots/print-01.svg", alt: "Print de resultado 1" },
  { src: "/screenshots/print-02.svg", alt: "Print de resultado 2" },
  { src: "/screenshots/print-03.svg", alt: "Print de resultado 3" },
  { src: "/screenshots/print-04.svg", alt: "Print de resultado 4" },
  { src: "/screenshots/print-05.svg", alt: "Print de resultado 5" },
  { src: "/screenshots/print-06.svg", alt: "Print de resultado 6" },
  { src: "/screenshots/print-07.svg", alt: "Print de resultado 7" },
  { src: "/screenshots/print-08.svg", alt: "Print de resultado 8" },
];

export default function SuccessStories() {
  return (
    <section id="stories" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <FadeUp className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Resultados reais
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-navy-deep sm:text-4xl">
            Histórias de Sucesso
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Prints reais de conversas, conquistas e marcos de quem passou pela
            mentoria — sem edição, sem encenação.
          </p>
        </FadeUp>

        {/* Screenshot grid */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {screenshots.map((shot, i) => (
            <motion.div
              key={shot.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              whileHover={{ y: -4 }}
              className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_16px_-8px_rgba(36,58,82,0.1)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-16px_rgba(36,58,82,0.25)]"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/15 via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
