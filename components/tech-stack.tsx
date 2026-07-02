const STACK = {
  Software: ["React", "Next.js", "TypeScript", "Node.js", "Python"],
  Datos: ["PostgreSQL", "APIs", "ETL", "Dashboards", "Power BI"],
  "Hardware e IoT": ["ESP32", "Raspberry Pi", "MQTT", "Sensores", "Modbus"],
  Infraestructura: ["Linux", "Docker", "Cloud", "Backups", "Monitoreo"],
}

export function TechStack() {
  return (
    <section
      id="stack"
      className="scroll-mt-24 border-y border-border bg-card/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              [ Stack tecnológico ]
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Tecnología elegida por contexto, no por moda.
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              Seleccionamos herramientas según criticidad, presupuesto, mantenimiento
              futuro y disponibilidad local de talento técnico.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {Object.entries(STACK).map(([category, items]) => (
              <div key={category}>
                <h3 className="font-mono text-sm text-muted-foreground">{category}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-background px-3 py-1.5 text-sm text-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_12px_oklch(0.87_0.19_128_/_15%)] cursor-default"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
