"use client"

import { useState } from "react"
import { ChevronDown, HelpCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const FAQS = [
  {
    question: "¿Noxia provee el hardware o integran el equipamiento que ya tenemos?",
    answer: "Soportamos ambas modalidades. Nos integramos con controladores (PLCs), sensores y redes industriales ya existentes en tu planta usando protocolos estándar (Modbus, MQTT, OPC UA). Si es necesario, también diseñamos y desarrollamos hardware IoT a medida (nodos basados en ESP32/Raspberry Pi) para capturar datos en puntos donde no hay infraestructura previa.",
  },
  {
    question: "¿Cómo garantizan la seguridad de los datos capturados en planta?",
    answer: "La seguridad es crítica en entornos operativos. Implementamos encriptación de extremo a extremo (TLS/SSL) en todas las comunicaciones MQTT y HTTP. Los datos locales se procesan en el Edge antes de subirse y las APIs en la nube operan bajo redes privadas virtuales (VPCs) con políticas estrictas de autenticación y backups automáticos redundantes.",
  },
  {
    question: "¿Cuál es el tiempo de desarrollo promedio para un proyecto?",
    answer: "Trabajamos bajo una metodología ágil orientada a valor rápido. Un MVP (Mínimo Producto Viable) funcional (como un tablero de control conectado a tus primeros 5 sensores) suele estar implementado y en producción entre 4 y 6 semanas. Proyectos de automatización más complejos o sistemas ERP personalizados toman de 2 a 4 meses.",
  },
  {
    question: "¿Cómo funciona el servicio de soporte post-lanzamiento?",
    answer: "Ofrecemos planes de soporte mensual con monitoreo de conectividad 24/7. Si un sensor deja de emitir señales o hay una caída en las APIs, nuestro sistema de alertas automatizado notifica a nuestro equipo técnico de inmediato. Además, incluimos horas mensuales para mejoras, actualizaciones de dependencias y optimizaciones continuas.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            [ FAQ ]
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Preguntas Frecuentes
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Respuestas técnicas y metodológicas para entender cómo trabajamos en el día a día.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className={cn(
                  "rounded-2xl border border-border bg-card/40 transition-colors duration-300",
                  isOpen ? "border-primary/30 bg-card/75" : "hover:border-border/80"
                )}
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3 text-sm font-semibold tracking-tight sm:text-base pr-4">
                    <HelpCircle className={cn(
                      "size-4 shrink-0 transition-colors duration-300",
                      isOpen ? "text-primary text-glow" : "text-muted-foreground"
                    )} />
                    {faq.question}
                  </span>
                  <span className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-transform duration-300",
                    isOpen ? "rotate-180 border-primary/40 text-primary" : ""
                  )}>
                    <ChevronDown className="size-4" />
                  </span>
                </button>

                {/* Smooth Heights Animating Grid */}
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed pl-13 border-t border-border/20 pt-4">
                      {faq.answer}
                    </div>
                  </div>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
