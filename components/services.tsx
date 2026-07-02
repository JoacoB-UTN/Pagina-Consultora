import { Cable, Code2, Cpu, LineChart, ShieldCheck, Wrench } from "lucide-react"

const SERVICES = [
  {
    icon: Code2,
    title: "Software a medida",
    description:
      "Aplicaciones web, sistemas internos, APIs e integraciones pensadas para procesos reales, no para demos.",
  },
  {
    icon: Cpu,
    title: "Hardware e IoT",
    description:
      "Sensores, placas, dispositivos conectados y captura de datos para operaciones industriales y comerciales.",
  },
  {
    icon: Cable,
    title: "Integraciones",
    description:
      "Conectamos ERPs, CRMs, pasarelas de pago, servicios cloud y equipos físicos en un flujo único.",
  },
  {
    icon: Wrench,
    title: "Modernización de sistemas",
    description:
      "Actualizamos software heredado, automatizamos tareas manuales y reducimos dependencia operativa.",
  },
  {
    icon: LineChart,
    title: "Data y analítica",
    description:
      "Dashboards, reportes y trazabilidad para tomar decisiones con información consistente y accesible.",
  },
  {
    icon: ShieldCheck,
    title: "Infraestructura y seguridad",
    description:
      "Servidores, redes, backups, monitoreo y buenas prácticas de seguridad desde el diseño.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            [ Servicios ]
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Software y hardware trabajando como un solo sistema.
          </h2>
          <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
            Acompañamos desde el diagnóstico técnico hasta la implementación,
            integrando código, dispositivos, datos e infraestructura.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group relative bg-card p-8 transition-colors hover:bg-secondary"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-background text-primary">
                <service.icon className="size-5" />
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
