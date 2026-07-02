import { ArrowUpRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 font-mono text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" />
          Consultora argentina de software + hardware
        </div>

        <h1 className="mt-8 max-w-4xl text-balance text-4xl font-semibold leading-[1] tracking-tight sm:text-6xl lg:text-7xl">
          Integramos tecnología que{" "}
          <span className="text-primary text-glow">hace avanzar tu operación</span>.
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          En Noxia diseñamos, desarrollamos e integramos soluciones de software,
          hardware e infraestructura para empresas argentinas que necesitan sistemas
          confiables, medibles y listos para crecer.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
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

        <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-10 sm:grid-cols-4">
          {[
            { value: "24/7", label: "Operaciones críticas" },
            { value: "HW+SW", label: "Integración completa" },
            { value: "AR", label: "Equipo en Argentina" },
            { value: "IoT", label: "Datos desde el campo" },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="font-mono text-2xl font-semibold tracking-tight sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
