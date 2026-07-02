"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { Blueprint } from "@/components/blueprint"

// Helper component for count-up animations
function StatCounter({ target, suffix = "", decimals = 0 }: { target: number; suffix?: string; decimals?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTimestamp: number | null = null
    const duration = 2000 // 2 seconds animation

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      const currentVal = progress * target
      setCount(currentVal)
      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }

    window.requestAnimationFrame(step)
  }, [target])

  return (
    <span>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background Grids */}
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Text/Copy Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Pill Indicator */}
            <div className="inline-flex self-start items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 font-mono text-xs text-muted-foreground animate-fade-in-up">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              Consultora argentina de software + hardware
            </div>

            {/* Title */}
            <h1 className="mt-8 max-w-2xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl animate-fade-in-up delay-100">
              Integramos tecnología que{" "}
              <span className="text-primary text-glow">hace avanzar tu operación</span>.
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg animate-fade-in-up delay-200">
              En Noxia diseñamos, desarrollamos e integramos soluciones de software,
              hardware e infraestructura para empresas argentinas que necesitan sistemas
              confiables, medibles y listos para crecer.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center animate-fade-in-up delay-300">
              <a
                href="#contacto"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Iniciar consulta
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#casos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card"
              >
                Ver soluciones
              </a>
            </div>
            
          </div>

          {/* Blueprint Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <Blueprint />
          </div>

        </div>

        {/* Stats Section with Dynamic Count-Up Animations */}
        <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-10 sm:grid-cols-4 animate-fade-in-up delay-400">
          <div>
            <dt className="font-mono text-2xl font-semibold tracking-tight sm:text-4xl text-primary text-glow">
              <StatCounter target={99.9} decimals={1} suffix="%" />
            </dt>
            <dd className="mt-1 text-sm text-muted-foreground">Uptime monitoreado</dd>
          </div>
          <div>
            <dt className="font-mono text-2xl font-semibold tracking-tight sm:text-4xl text-primary text-glow">
              <StatCounter target={500} suffix="+" />
            </dt>
            <dd className="mt-1 text-sm text-muted-foreground">Dispositivos conectados</dd>
          </div>
          <div>
            <dt className="font-mono text-2xl font-semibold tracking-tight sm:text-4xl text-primary text-glow">
              <StatCounter target={15} suffix="+" />
            </dt>
            <dd className="mt-1 text-sm text-muted-foreground">Sistemas integrados</dd>
          </div>
          <div>
            <dt className="font-mono text-2xl font-semibold tracking-tight sm:text-4xl text-foreground flex items-center gap-2">
              24/7
              <span className="inline-block size-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_oklch(0.87_0.19_128)]" />
            </dt>
            <dd className="mt-1 text-sm text-muted-foreground">Monitoreo crítico activo</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
