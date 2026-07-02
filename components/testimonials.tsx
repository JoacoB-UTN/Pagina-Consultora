const PRINCIPLES = [
  {
    quote:
      "Hablamos con claridad técnica, documentamos decisiones y dejamos sistemas que el equipo puede operar.",
    name: "Claridad",
    role: "Documentación, handoff y decisiones trazables",
  },
  {
    quote:
      "Diseñamos pensando en el ciclo completo: software, hardware, soporte, mantenimiento y crecimiento.",
    name: "Continuidad",
    role: "Soluciones sostenibles después del lanzamiento",
  },
  {
    quote:
      "Priorizamos impacto operativo: menos pasos manuales, más visibilidad y datos confiables para decidir.",
    name: "Operacion",
    role: "Automatización y control en procesos reales",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32" aria-label="Principios">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            [ Principios ]
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Cómo trabajamos cuando la tecnología toca la operación.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PRINCIPLES.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-8"
            >
              <blockquote className="text-pretty text-lg leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 border-t border-border pt-6">
                <p className="font-medium">{t.name}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
