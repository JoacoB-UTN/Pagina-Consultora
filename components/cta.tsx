"use client"

import React, { useState } from "react"
import { ArrowUpRight, CheckCircle2, Loader2, Mail, Send } from "lucide-react"

export function CTA() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    empresa: "",
    tipo: "software",
    mensaje: "",
  })
  
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle")
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.nombre.trim() || !formData.email.trim() || !formData.mensaje.trim()) {
      setError("Por favor completa los campos obligatorios (*).")
      return
    }
    
    setError(null)
    setStatus("submitting")
    
    // Simulate API call
    setTimeout(() => {
      setStatus("success")
      setFormData({
        nombre: "",
        email: "",
        empresa: "",
        tipo: "software",
        mensaje: "",
      })
    }, 1500)
  }

  return (
    <section id="contacto" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Bordered Card */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-12 sm:px-12 sm:py-20 lg:p-16">
          {/* Decorative Grids */}
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -bottom-32 left-1/2 h-[320px] w-[560px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-start z-10">
            
            {/* Left Column: Direct Info & Copy */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-primary">
                  [ Consulta inicial ]
                </span>
                <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
                  ¿Tenés un proyecto en mente?
                </h2>
                <p className="mt-6 text-pretty text-base text-muted-foreground leading-relaxed">
                  Conversemos sobre tu sistema, tus equipos o tu operación. En una primera
                  charla entendemos el problema y te proponemos un camino concreto, sin compromisos.
                </p>
              </div>

              <div className="mt-12 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-background text-primary">
                    <Mail className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground font-mono">Contacto directo</p>
                    <a
                      href="mailto:hola@noxia.com.ar"
                      className="text-base font-semibold hover:text-primary transition-colors flex items-center gap-1.5"
                    >
                      hola@noxia.com.ar
                      <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 rounded-2xl border border-border bg-background/50 backdrop-blur-sm p-6 sm:p-8 shadow-xl">
              
              {status === "success" ? (
                // Success State View
                <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
                  <span className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-6 animate-pulse-glow">
                    <CheckCircle2 className="size-8" />
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tight">¡Consulta recibida!</h3>
                  <p className="mt-3 max-w-sm text-sm text-muted-foreground leading-relaxed">
                    Gracias por comunicarte con Noxia. Uno de nuestros ingenieros revisará tu caso y te responderá en menos de 24 horas hábiles.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 rounded-full border border-border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-card"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                // Form Fields View
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-lg font-semibold tracking-tight font-mono border-b border-border/50 pb-3">
                    [ Formulario de contacto ]
                  </h3>
                  
                  {error && (
                    <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive font-mono">
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="nombre" className="block text-xs font-mono text-muted-foreground mb-1.5">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        name="nombre"
                        id="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        placeholder="Ej. Juan Pérez"
                        className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm placeholder-muted-foreground/50 focus:border-primary focus:outline-none disabled:opacity-50"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-mono text-muted-foreground mb-1.5">
                        Correo electrónico *
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        placeholder="Ej. juan@empresa.com"
                        className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm placeholder-muted-foreground/50 focus:border-primary focus:outline-none disabled:opacity-50"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="empresa" className="block text-xs font-mono text-muted-foreground mb-1.5">
                        Empresa / Organización
                      </label>
                      <input
                        type="text"
                        name="empresa"
                        id="empresa"
                        value={formData.empresa}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        placeholder="Ej. Industrias AR"
                        className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm placeholder-muted-foreground/50 focus:border-primary focus:outline-none disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label htmlFor="tipo" className="block text-xs font-mono text-muted-foreground mb-1.5">
                        Área de interés
                      </label>
                      <select
                        name="tipo"
                        id="tipo"
                        value={formData.tipo}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:border-primary focus:outline-none disabled:opacity-50 appearance-none"
                      >
                        <option value="software">Software a Medida</option>
                        <option value="hardware">Hardware e IoT</option>
                        <option value="integracion">Integración / Automatización</option>
                        <option value="consultoria">Consultoría Integral</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="mensaje" className="block text-xs font-mono text-muted-foreground mb-1.5">
                      Detalle del proyecto o consulta *
                    </label>
                    <textarea
                      name="mensaje"
                      id="mensaje"
                      rows={4}
                      value={formData.mensaje}
                      onChange={handleChange}
                      disabled={status === "submitting"}
                      placeholder="Describí brevemente tu proceso operativo o la solución que necesitás integrar..."
                      className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm placeholder-muted-foreground/50 focus:border-primary focus:outline-none disabled:opacity-50 resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:shadow-[0_0_12px_oklch(0.87_0.19_128_/_40%)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Procesando consulta...
                      </>
                    ) : (
                      <>
                        Enviar consulta
                        <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
