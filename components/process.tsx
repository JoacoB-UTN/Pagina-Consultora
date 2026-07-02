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
  return (
    <section
      id="proceso"
      className="scroll-mt-24 border-y border-border bg-card/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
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

        <ol className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => (
            <li key={item.step} className="relative border-t border-border pt-6">
              <span className="font-mono text-sm text-primary">{item.step}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
