"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Soluciones", href: "#casos" },
  { label: "Stack", href: "#stack" },
  { label: "Enfoque", href: "#equipo" },
]

function NoxiaMark() {
  return (
    <span className="flex size-7 items-center justify-center rounded-sm bg-primary text-primary-foreground">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
        <path d="M5 19V5h3.2l7.6 8.7V5H19v14h-3.2L8.2 10.3V19H5Z" fill="currentColor" />
      </svg>
    </span>
  )
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  // Detect scroll offset for sticky header styling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Scroll Spy Observer to detect active section in viewport
  useEffect(() => {
    const sectionIds = ["servicios", "proceso", "casos", "stack", "equipo", "contacto"]
    const elements = sectionIds.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px", // Trigger active link around upper middle viewport
      threshold: 0.1,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, observerOptions)

    elements.forEach((el) => observer.observe(el))

    // Reset active link when scrolled to top
    const handleScrollTop = () => {
      if (window.scrollY < 100) {
        setActiveSection("")
      }
    }
    window.addEventListener("scroll", handleScrollTop, { passive: true })

    return () => {
      elements.forEach((el) => observer.unobserve(el))
      window.removeEventListener("scroll", handleScrollTop)
    }
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl py-0"
          : "border-b border-transparent py-2",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2" aria-label="Noxia inicio">
          <NoxiaMark />
          <span className="text-base font-semibold tracking-tight">Noxia</span>
        </a>

        {/* Desktop Navigation Links with Scroll Spy Highlight */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === `#${activeSection}`
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm transition-colors relative py-1",
                  isActive
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-primary rounded-full animate-fade-in" />
                )}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contacto"
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
              activeSection === "contacto"
                ? "bg-primary text-primary-foreground shadow-[0_0_12px_oklch(0.87_0.19_128_/_40%)]"
                : "bg-primary text-primary-foreground hover:opacity-90"
            )}
          >
            Consultar
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-9 items-center justify-center rounded-md border border-border text-foreground md:hidden"
          aria-label={open ? "Cerrar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col px-4 py-4" aria-label="Movil">
            {NAV_LINKS.map((link) => {
              const isActive = link.href === `#${activeSection}`
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "py-3 text-sm transition-colors flex items-center justify-between",
                    isActive ? "text-primary font-semibold" : "text-muted-foreground",
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="size-1.5 rounded-full bg-primary" />}
                </a>
              )
            })}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-primary py-2.5 text-center text-sm font-medium text-primary-foreground"
            >
              Consultar
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
