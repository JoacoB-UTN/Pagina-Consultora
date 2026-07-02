"use client"

import { useState, useEffect, useRef } from "react"
import { AlertTriangle, CheckCircle, Cpu, RefreshCw, Server, Wifi } from "lucide-react"

export function IotDemo() {
  const [temp, setTemp] = useState<number>(45)
  const [pressure, setPressure] = useState<number>(4.2)
  const [isCritical, setIsCritical] = useState<boolean>(false)
  const [logs, setLogs] = useState<Array<{ time: string; type: "info" | "warning" | "error"; text: string }>>([
    { time: "15:30:05", type: "info", text: "Broker MQTT conectado correctamente." },
    { time: "15:30:06", type: "info", text: "Dispositivo 'Noxia-ModelX-01' inicializado en canal seguro." }
  ])
  const [history, setHistory] = useState<number[]>([45, 46, 44, 45, 48, 47, 46, 45, 45, 45])
  const logContainerRef = useRef<HTMLDivElement>(null)

  // Append logs helper
  const addLog = (text: string, type: "info" | "warning" | "error" = "info") => {
    const now = new Date()
    const timeStr = now.toTimeString().split(" ")[0]
    setLogs((prev) => [...prev, { time: timeStr, type, text }].slice(-30)) // Keep last 30 logs
  }

  // Scroll to bottom of log whenever logs change
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight
    }
  }, [logs])

  // Log changes on temperature and pressure
  useEffect(() => {
    if (temp > 80) {
      addLog(`ALERTA: Temperatura crítica: ${temp}°C registrada en sensor secundario.`, "error")
    } else if (temp > 70) {
      addLog(`ADVERTENCIA: Temperatura elevada: ${temp}°C.`, "warning")
    }
    
    // Add value to history
    setHistory((prev) => [...prev.slice(1), temp])
  }, [temp])

  useEffect(() => {
    if (pressure > 8) {
      addLog(`ALERTA: Presión crítica: ${pressure.toFixed(1)} bar. Válvula de alivio requerida.`, "error")
    } else if (pressure > 6.5) {
      addLog(`ADVERTENCIA: Presión en aumento: ${pressure.toFixed(1)} bar.`, "warning")
    }
  }, [pressure])

  // Log toggle changes
  const handleCriticalToggle = () => {
    const nextVal = !isCritical
    setIsCritical(nextVal)
    if (nextVal) {
      addLog("¡CRÍTICO! Simulación de parada de emergencia activada por hardware.", "error")
    } else {
      addLog("Falla desactivada. Restaurando operaciones normales.", "info")
    }
  }

  // Simulated minor fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isCritical) {
        setTemp((t) => {
          const delta = (Math.random() - 0.5) * 2
          const next = Math.max(10, Math.min(99, Number((t + delta).toFixed(0))))
          return next
        })
        setPressure((p) => {
          const delta = (Math.random() - 0.5) * 0.4
          const next = Math.max(0.5, Math.min(9.9, Number((p + delta).toFixed(1))))
          return next
        })
      }
    }, 4000)

    return () => clearInterval(interval)
  }, [isCritical])

  // Status computation
  const isTempCritical = temp > 80
  const isTempWarning = temp > 70 && temp <= 80
  const isPressureCritical = pressure > 8
  const isPressureWarning = pressure > 6.5 && pressure <= 8

  // Generate SVG path for the history chart
  const getSvgPath = () => {
    const width = 280
    const height = 60
    const maxVal = 100
    const minVal = 0
    const stepX = width / (history.length - 1)
    
    const points = history.map((val, index) => {
      const x = index * stepX
      // Inverse height because SVG Y goes downwards
      const y = height - ((val - minVal) / (maxVal - minVal)) * height
      return `${x},${y}`
    })

    return `M ${points.join(" L ")}`
  }

  return (
    <section id="demo" className="scroll-mt-24 py-24 sm:py-32 bg-card/20 border-y border-border/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="max-w-3xl mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            [ Demostración Interactiva ]
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Simulador de Monitoreo Industrial en Tiempo Real
          </h2>
          <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
            Experimenta cómo interactúan el software y el hardware en Noxia. Modifica las variables físicas del sensor a la izquierda y observa cómo reacciona el panel de control a la derecha al instante.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          
          {/* LEFT COLUMN: The Physical IoT Sensor Device */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 md:p-8 relative overflow-hidden shadow-xl">
            {/* Industrial design markings */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-md bg-secondary text-primary">
                    <Cpu className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold tracking-wider font-mono">NOX-NODE-01</h3>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Módulo Sensor Industrial</p>
                  </div>
                </div>
                {/* Physical LEDs */}
                <div className="flex gap-2">
                  <div className="flex flex-col items-center">
                    <div className={`size-2.5 rounded-full transition-all duration-300 ${isCritical || isTempCritical || isPressureCritical ? "bg-destructive/40 shadow-none" : "bg-primary shadow-[0_0_8px_oklch(0.87_0.19_128)] animate-pulse"}`} />
                    <span className="text-[7px] text-muted-foreground mt-1">RUN</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className={`size-2.5 rounded-full transition-all duration-300 ${isCritical || isTempCritical || isPressureCritical ? "bg-destructive shadow-[0_0_8px_oklch(0.63_0.21_27)] animate-pulse" : "bg-destructive/20 shadow-none"}`} />
                    <span className="text-[7px] text-muted-foreground mt-1">WARN</span>
                  </div>
                </div>
              </div>

              {/* Slider 1: Temperature */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="temp-slider" className="text-sm font-medium flex items-center gap-2">
                    <span>Temperatura del Calentador</span>
                    {isTempCritical && <AlertTriangle className="size-3 text-destructive animate-bounce" />}
                  </label>
                  <span className={`font-mono text-sm font-semibold ${isTempCritical ? "text-destructive" : isTempWarning ? "text-amber-500" : "text-primary"}`}>
                    {temp}°C
                  </span>
                </div>
                <input
                  id="temp-slider"
                  type="range"
                  min="15"
                  max="99"
                  value={temp}
                  onChange={(e) => setTemp(Number(e.target.value))}
                  disabled={isCritical}
                  className="w-full h-1.5 bg-background rounded-lg appearance-none cursor-pointer accent-primary disabled:opacity-30 disabled:cursor-not-allowed"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1 font-mono">
                  <span>15°C</span>
                  <span>70°C (Límite)</span>
                  <span>99°C</span>
                </div>
              </div>

              {/* Slider 2: Pressure */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="pressure-slider" className="text-sm font-medium flex items-center gap-2">
                    <span>Presión del Compresor</span>
                    {isPressureCritical && <AlertTriangle className="size-3 text-destructive animate-bounce" />}
                  </label>
                  <span className={`font-mono text-sm font-semibold ${isPressureCritical ? "text-destructive" : isPressureWarning ? "text-amber-500" : "text-primary"}`}>
                    {pressure.toFixed(1)} bar
                  </span>
                </div>
                <input
                  id="pressure-slider"
                  type="range"
                  min="0.5"
                  max="9.9"
                  step="0.1"
                  value={pressure}
                  onChange={(e) => setPressure(Number(e.target.value))}
                  disabled={isCritical}
                  className="w-full h-1.5 bg-background rounded-lg appearance-none cursor-pointer accent-primary disabled:opacity-30 disabled:cursor-not-allowed"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1 font-mono">
                  <span>0.5 bar</span>
                  <span>6.5 bar (Límite)</span>
                  <span>9.9 bar</span>
                </div>
              </div>
            </div>

            {/* Critical Simulation Trigger */}
            <div className="border-t border-border/50 pt-6">
              <div className="flex items-center justify-between rounded-xl bg-background/50 border border-border/60 p-4">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider font-mono">Falla de Emergencia</h4>
                  <p className="text-[10px] text-muted-foreground">Simula una interrupción física del sensor</p>
                </div>
                <button
                  type="button"
                  onClick={handleCriticalToggle}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${isCritical ? "bg-destructive" : "bg-secondary"}`}
                  aria-pressed={isCritical}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block size-5 transform rounded-full bg-foreground shadow ring-0 transition duration-200 ease-in-out ${isCritical ? "translate-x-5" : "translate-x-0"}`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: The Cloud-Connected Software Dashboard */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-border/80 bg-background/50 p-6 md:p-8 shadow-xl relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 grid-lines opacity-[0.03] pointer-events-none" />

            <div>
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                <div className="flex items-center gap-2">
                  <span className="p-1 rounded-md bg-primary/10 text-primary">
                    <Server className="size-4" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-wider font-mono uppercase">Panel SCADA / Telemetría</h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="inline-flex size-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Wifi className="size-3" /> MQTT LNK: OK
                  </span>
                </div>
              </div>

              {/* Digital Metrics Widgets */}
              <div className="grid gap-4 sm:grid-cols-2 mb-6">
                
                {/* Metric Temp */}
                <div className="rounded-xl border border-border/80 bg-card p-4 flex justify-between items-center relative overflow-hidden">
                  {isTempCritical && <div className="absolute inset-0 bg-destructive/5 animate-pulse" />}
                  <div>
                    <span className="text-[10px] uppercase font-mono text-muted-foreground tracking-wider">TEMP_CORE</span>
                    <h4 className="text-2xl font-semibold font-mono tracking-tight mt-1">
                      {isCritical ? "--" : `${temp}°C`}
                    </h4>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold font-mono ${isCritical ? "bg-secondary text-muted-foreground" : isTempCritical ? "bg-destructive/15 text-destructive animate-pulse" : isTempWarning ? "bg-amber-500/15 text-amber-500" : "bg-primary/15 text-primary"}`}>
                    {isCritical ? "SHUTDOWN" : isTempCritical ? "ALERTA" : isTempWarning ? "ADVERT" : "NORMAL"}
                  </span>
                </div>

                {/* Metric Pressure */}
                <div className="rounded-xl border border-border/80 bg-card p-4 flex justify-between items-center relative overflow-hidden">
                  {isPressureCritical && <div className="absolute inset-0 bg-destructive/5 animate-pulse" />}
                  <div>
                    <span className="text-[10px] uppercase font-mono text-muted-foreground tracking-wider">PRESS_VLV</span>
                    <h4 className="text-2xl font-semibold font-mono tracking-tight mt-1">
                      {isCritical ? "--" : `${pressure.toFixed(1)} bar`}
                    </h4>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold font-mono ${isCritical ? "bg-secondary text-muted-foreground" : isPressureCritical ? "bg-destructive/15 text-destructive animate-pulse" : isPressureWarning ? "bg-amber-500/15 text-amber-500" : "bg-primary/15 text-primary"}`}>
                    {isCritical ? "SHUTDOWN" : isPressureCritical ? "CRÍTICO" : isPressureWarning ? "ADVERT" : "NORMAL"}
                  </span>
                </div>

              </div>

              {/* Dynamic Trend Mini Chart */}
              <div className="rounded-xl border border-border/60 bg-card/40 p-4 mb-6">
                <div className="flex justify-between items-center mb-2 text-[10px] font-mono text-muted-foreground">
                  <span>HISTÓRICO_TEMPERATURA (Últimos 10 ciclos)</span>
                  <span className="flex items-center gap-1">
                    <RefreshCw className="size-2.5 animate-spin" /> LIVE_DATALINE
                  </span>
                </div>
                <div className="h-16 w-full flex items-end justify-center pt-2">
                  {isCritical ? (
                    <div className="text-xs text-muted-foreground/40 font-mono italic">Sin lecturas históricas disponibles</div>
                  ) : (
                    <svg viewBox="0 0 280 60" className="w-full h-full text-primary" preserveAspectRatio="none">
                      {/* Gradient fill */}
                      <defs>
                        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="oklch(0.87 0.19 128)" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="oklch(0.87 0.19 128)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d={`${getSvgPath()} L 280,60 L 0,60 Z`}
                        fill="url(#chartGrad)"
                      />
                      {/* Line */}
                      <path
                        d={getSvgPath()}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="transition-all duration-300"
                      />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            {/* LIVE EVENT LOG CONTAINER */}
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground uppercase mb-2">
                <span>Registro del Sistema (LOGS)</span>
                <span>Canal: secure_mqtt/event</span>
              </div>
              <div
                ref={logContainerRef}
                className="h-28 rounded-xl border border-border/80 bg-background p-3.5 font-mono text-[10px] overflow-y-auto space-y-1.5 scrollbar-thin select-text"
              >
                {logs.map((log, index) => (
                  <div key={index} className="flex gap-2 leading-relaxed">
                    <span className="text-muted-foreground/50 shrink-0">{log.time}</span>
                    <span className={`shrink-0 font-semibold uppercase ${log.type === "error" ? "text-destructive" : log.type === "warning" ? "text-amber-500" : "text-primary"}`}>
                      [{log.type}]
                    </span>
                    <span className={log.type === "error" ? "text-muted-foreground text-glow" : "text-muted-foreground"}>
                      {log.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
