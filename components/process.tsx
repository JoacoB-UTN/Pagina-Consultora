"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const STEPS = [
  {
    step: "01",
    title: "Diagnóstico",
    description:
      "Relevamos procesos, sistemas, equipos y objetivos. Detectamos riesgos, dependencias y oportunidades de automatización.",
  },
  {
    step: "02",
    title: "Diseño técnico",
    description:
      "Definimos arquitectura, componentes, integraciones y un plan de entrega realista para software y hardware.",
  },
  {
    step: "03",
    title: "Implementación",
    description:
      "Construimos en ciclos cortos, con pruebas, demos y visibilidad del avance para ajustar temprano.",
  },
  {
    step: "04",
    title: "Soporte y mejora",
    description:
      "Lanzamos, monitoreamos y optimizamos. Dejamos documentación clara y acompañamos la evolución.",
  },
]

export function Process() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section
      id="proceso"
      className="scroll-mt-24 border-y border-border bg-card/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary animate-pulse-glow">
              [ Metodología ]
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Un proceso claro, sin sorpresas.
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-muted-foreground">
            Trabajamos con entregas visibles y decisiones técnicas explicadas en lenguaje claro.
          </p>
        </div>

        {/* Interactive Step Timeline */}
        <ol className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, index) => {
            const stepNum = Number(item.step)
            const isHovered = hoveredIndex !== null && hoveredIndex === index
            const isPassed = hoveredIndex !== null && stepNum <= hoveredIndex + 1

            return (
              <li
                key={item.step}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative border-t border-border pt-6 transition-all duration-500 cursor-default group"
              >
                {/* Dotted Pipeline Connector (Desktop Only) */}
                {item.step !== "04" && (
                  <div className="hidden lg:block absolute top-0 left-0 right-[-32px] h-px border-t border-dashed border-border/80 pointer-events-none z-0">
                    <div
                      className={cn(
                        "h-full w-0 bg-primary transition-all duration-500 ease-out",
                        isPassed ? "w-full shadow-[0_0_8px_oklch(0.87_0.19_128)]" : ""
                      )}
                    />
                  </div>
                )}

                {/* Step Highlight Top Border Overlay */}
                <div
                  className={cn(
                    "absolute top-0 left-0 h-px bg-primary w-0 transition-all duration-500 ease-out z-10",
                    isHovered || (hoveredIndex !== null && index < hoveredIndex)
                      ? "w-full shadow-[0_0_8px_oklch(0.87_0.19_128)]"
                      : ""
                  )}
                />

                {/* Step Circle Indicator */}
                <span
                  className={cn(
                    "inline-block font-mono text-sm px-2 py-0.5 rounded border transition-colors duration-300",
                    isHovered
                      ? "text-primary border-primary bg-primary/10 shadow-[0_0_8px_oklch(0.87_0.19_128_/_20%)]"
                      : "text-muted-foreground border-border bg-background"
                  )}
                >
                  {item.step}
                </span>

                {/* Title */}
                <h3
                  className={cn(
                    "mt-4 text-xl font-semibold tracking-tight transition-colors duration-300",
                    isHovered ? "text-primary text-glow" : "text-foreground"
                  )}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-foreground/90">
                  {item.description}
                </p>
              </li>
            )
          })}
        </ol>

      </div>
    </section>
  )
}
