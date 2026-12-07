"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, margin: "-12% 0px" } as const;

type Props = { children: ReactNode; className?: string; delay?: number };

/* Entrada discreta: sobe poucos pixels e ganha opacidade. */
export function Reveal({ children, className = "", delay = 0 }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* Título que sobe de dentro de uma máscara. O gatilho fica no contêiner,
   porque o texto começa fora da área visível da máscara. */
export function RevealTitle({ children, className = "", delay = 0 }: Props) {
  return (
    <motion.span
      className={`block overflow-hidden pb-[0.1em] ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      <motion.span
        className="block"
        variants={{ hidden: { y: "105%" }, visible: { y: 0 } }}
        transition={{ duration: 0.95, ease, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/* Imagem revelada por máscara, de cima para baixo. */
export function MaskReveal({ children, className = "", delay = 0 }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={viewport}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* Linha fina que se desenha da esquerda para a direita. */
export function Rule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left bg-current ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewport}
      transition={{ duration: 1.1, ease, delay }}
    />
  );
}

/* Parallax sutil: o conteúdo desliza alguns pontos percentuais com o scroll. */
export function Parallax({ children, className = "", amount = 5 }: Props & { amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%] will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
