const FOOTER = {
  Servicios: ["Software a medida", "Hardware e IoT", "Integraciones", "Infraestructura"],
  Empresa: ["Sobre Noxia", "Enfoque", "Soluciones", "Contacto"],
  Recursos: ["Diagnóstico", "Soporte", "Documentación", "Argentina"],
}

function NoxiaMark() {
  return (
    <span className="flex size-7 items-center justify-center rounded-sm bg-primary text-primary-foreground">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
        <path d="M5 19V5h3.2l7.6 8.7V5H19v14h-3.2L8.2 10.3V19H5Z" fill="currentColor" />
      </svg>
    </span>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_2fr]">
          <div>
            <a href="#" className="flex items-center gap-2" aria-label="Noxia inicio">
              <NoxiaMark />
              <span className="text-base font-semibold tracking-tight">Noxia</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Consultora argentina de software y hardware para empresas que necesitan
              sistemas confiables, integrados y mantenibles.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {Object.entries(FOOTER).map(([title, links]) => (
              <div key={title}>
                <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#contacto"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Noxia. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {["LinkedIn", "GitHub", "Email"].map((social) => (
              <a
                key={social}
                href={social === "Email" ? "mailto:hola@noxia.com.ar" : "#"}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
