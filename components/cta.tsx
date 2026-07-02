import { ArrowUpRight } from "lucide-react"

export function CTA() {
  return (
    <section id="contacto" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 sm:px-16 sm:py-24">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -bottom-32 left-1/2 h-[320px] w-[560px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              ¿Tenés un proyecto en mente?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
              Conversemos sobre tu sistema, tus equipos o tu operación. En una primera
              charla entendemos el problema y te proponemos un camino concreto.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="mailto:hola@noxia.com.ar"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Escribir a Noxia
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="mailto:hola@noxia.com.ar"
                className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                hola@noxia.com.ar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
