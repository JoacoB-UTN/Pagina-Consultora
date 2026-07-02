import { ArrowUpRight } from "lucide-react"

const CASES = [
  {
    tag: "Industria",
    title: "Monitoreo de equipos y tableros operativos",
    result: "Datos en tiempo real",
    description:
      "Captura desde sensores, normalización de datos y visualización para mantenimiento, producción y alertas.",
    metric: "IoT",
    metricLabel: "hardware conectado",
  },
  {
    tag: "Operaciones",
    title: "Sistemas internos para procesos críticos",
    result: "Menos tareas manuales",
    description:
      "Gestión de órdenes, stock, usuarios, reportes y aprobaciones integradas con herramientas existentes.",
    metric: "API",
    metricLabel: "integraciones limpias",
  },
  {
    tag: "Infraestructura",
    title: "Redes, servidores y continuidad operativa",
    result: "Mayor disponibilidad",
    description:
      "Diseño de entornos, backups, monitoreo, accesos seguros y documentación para equipos técnicos.",
    metric: "24/7",
    metricLabel: "monitoreo posible",
  },
]

export function CaseStudies() {
  return (
    <section id="casos" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            [ Soluciones ]
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Áreas donde combinamos código, equipos y operación.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {CASES.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col justify-between rounded-xl border border-border bg-card p-8 transition-colors hover:border-primary/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
                    {item.tag}
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <div className="mt-8 flex items-end justify-between border-t border-border pt-6">
                <div>
                  <p className="font-mono text-3xl font-semibold tracking-tight text-primary">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.metricLabel}</p>
                </div>
                <p className="text-right text-sm font-medium">{item.result}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
