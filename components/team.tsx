const FOCUS = [
  { name: "Software", role: "Apps, APIs, automatización e integraciones", initials: "SW" },
  { name: "Hardware", role: "Dispositivos, sensores, redes y puesta en marcha", initials: "HW" },
  { name: "Datos", role: "Dashboards, trazabilidad y reportes operativos", initials: "DT" },
  { name: "Soporte", role: "Monitoreo, documentación y mejora continua", initials: "SP" },
]

export function Team() {
  return (
    <section
      id="equipo"
      className="scroll-mt-24 border-y border-border bg-card/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            [ Enfoque ]
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Un equipo técnico orientado a resolver, implementar y acompañar.
          </h2>
          <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
            Noxia combina desarrollo, integración e infraestructura para que cada
            proyecto llegue a producción con responsables claros.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS.map((member) => (
            <div
              key={member.name}
              className="rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary/40"
            >
              <div
                className="flex size-14 items-center justify-center rounded-full bg-secondary font-mono text-lg font-semibold text-primary"
                aria-hidden="true"
              >
                {member.initials}
              </div>
              <h3 className="mt-5 font-semibold tracking-tight">{member.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
