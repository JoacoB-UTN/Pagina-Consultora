const SECTORS = ["Industria", "Retail", "Agro", "Logistica", "Salud", "Servicios"]

export function LogoCloud() {
  return (
    <section className="border-y border-border bg-card/30 py-12" aria-label="Sectores">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Donde Noxia puede aportar valor
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {SECTORS.map((name) => (
            <span
              key={name}
              className="text-xl font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
