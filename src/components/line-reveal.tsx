"use client";

import { useEffect, useRef } from "react";

/**
 * Texto que sobe por linha atrás de uma máscara (250 ms, 40 ms entre linhas). As linhas saem do
 * offsetTop de cada palavra. Leitores de tela leem o texto inteiro do .sr-only; as palavras ficam fora da árvore.
 */
export function LineReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let line = -1;
    let top = -Infinity;
    el.querySelectorAll<HTMLElement>(".line-mask").forEach((mask) => {
      if (mask.offsetTop > top + 2) {
        line++;
        top = mask.offsetTop;
      }
      mask.style.setProperty("--line", String(line));
    });
    el.classList.add("is-ready");
  }, []);

  const words = text.split(" ");
  return (
    <p ref={ref} className={`line-reveal ${className ?? ""}`}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="line-mask">
            <span className="line-word">{word}</span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </p>
  );
}
