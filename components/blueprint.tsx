"use client"

import { useEffect, useState } from "react"

export function Blueprint() {
  const [activeNode, setActiveNode] = useState<string | null>(null)
  const [dataPackets, setDataPackets] = useState<Array<{ id: number; pathId: string; progress: number }>>([])

  // Simulate data packets travelling along paths
  useEffect(() => {
    const interval = setInterval(() => {
      setDataPackets((prev) => {
        // Increment progress of existing packets
        const updated = prev
          .map((p) => ({ ...p, progress: p.progress + 2 }))
          .filter((p) => p.progress < 100)

        // Randomly add a new packet
        if (Math.random() > 0.4 && updated.length < 5) {
          const pathIds = ["path-sensor", "path-db", "path-cloud", "path-factory"]
          const randomPath = pathIds[Math.floor(Math.random() * pathIds.length)]
          updated.push({
            id: Date.now() + Math.random(),
            pathId: randomPath,
            progress: 0,
          })
        }
        return updated
      })
    }, 80)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full aspect-square max-w-[480px] mx-auto rounded-2xl border border-border/60 bg-card/40 p-4 font-mono text-[10px] overflow-hidden select-none animate-fade-in delay-200">
      {/* Blueprint Grid Background - pointer-events-none added to allow hover on SVG */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.05),transparent_80%)] pointer-events-none" />
      <div className="absolute inset-0 grid-lines opacity-10 pointer-events-none" />
      
      {/* Scanline Animation */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-primary/20 blur-[1px] animate-scan pointer-events-none" />

      {/* Decorative Technical Markings */}
      <div className="absolute top-3 left-3 text-muted-foreground/60 flex items-center gap-1.5 pointer-events-none">
        <span className="inline-block size-1.5 rounded-full bg-primary animate-pulse" />
        NOX_SYS_DIAG_v2.0
      </div>
      <div className="absolute bottom-3 right-3 text-muted-foreground/40 pointer-events-none">
        SYS_STATUS: RUNNING
      </div>
      <div className="absolute top-3 right-3 text-muted-foreground/40 pointer-events-none">
        LOC: LAT_34.6037_S
      </div>

      {/* Main SVG Graphic */}
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full text-muted-foreground relative z-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.87 0.19 128)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="oklch(0.87 0.19 128)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* --- CONNECTIONS (PATHS) --- */}
        {/* Sensor to Central Hub */}
        <path
          id="path-sensor"
          d="M 80 120 L 200 200"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.15"
          fill="none"
        />
        {/* DB to Central Hub */}
        <path
          id="path-db"
          d="M 320 120 L 200 200"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.15"
          fill="none"
        />
        {/* Cloud to Central Hub */}
        <path
          id="path-cloud"
          d="M 80 280 L 200 200"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.15"
          fill="none"
        />
        {/* Factory to Central Hub */}
        <path
          id="path-factory"
          d="M 320 280 L 200 200"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.15"
          fill="none"
        />

        {/* --- ANIMATED FLOW DOTS (via CSS) --- */}
        <path
          d="M 80 120 L 200 200"
          stroke="oklch(0.87 0.19 128)"
          strokeWidth="1.5"
          strokeOpacity="0.6"
          fill="none"
          className="animate-flow-dash"
        />
        <path
          d="M 320 120 L 200 200"
          stroke="oklch(0.87 0.19 128)"
          strokeWidth="1.5"
          strokeOpacity="0.6"
          fill="none"
          className="animate-flow-dash"
        />
        <path
          d="M 80 280 L 200 200"
          stroke="oklch(0.87 0.19 128)"
          strokeWidth="1.5"
          strokeOpacity="0.6"
          fill="none"
          className="animate-flow-dash"
        />
        <path
          d="M 320 280 L 200 200"
          stroke="oklch(0.87 0.19 128)"
          strokeWidth="1.5"
          strokeOpacity="0.6"
          fill="none"
          className="animate-flow-dash"
        />

        {/* --- LIVE DATA PACKETS (React State Driven) --- */}
        {dataPackets.map((packet) => {
          let start = { x: 80, y: 120 }
          let end = { x: 200, y: 200 }
          if (packet.pathId === "path-db") start = { x: 320, y: 120 }
          else if (packet.pathId === "path-cloud") start = { x: 80, y: 280 }
          else if (packet.pathId === "path-factory") start = { x: 320, y: 280 }

          // Calculate current coordinates based on progress
          const ratio = packet.progress / 100
          const currentX = start.x + (end.x - start.x) * ratio
          const currentY = start.y + (end.y - start.y) * ratio

          return (
            <circle
              key={packet.id}
              cx={currentX}
              cy={currentY}
              r="3.5"
              fill="oklch(0.87 0.19 128)"
              className="filter drop-shadow-[0_0_4px_oklch(0.87_0.19_128)]"
            />
          )
        })}

        {/* --- NODES --- */}

        {/* Central Hub (Gateway / Controller) */}
        <g
          className="cursor-pointer group"
          onClick={() => setActiveNode("hub")}
          onMouseEnter={() => setActiveNode("hub")}
          onMouseLeave={() => setActiveNode(null)}
        >
          <circle cx="200" cy="200" r="35" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
          <circle cx="200" cy="200" r="30" fill="oklch(0.2 0.005 260)" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
          {activeNode === "hub" && (
            <circle cx="200" cy="200" r="30" fill="url(#glow)" stroke="oklch(0.87 0.19 128)" strokeWidth="1.5" />
          )}
          <circle cx="200" cy="200" r="8" fill="oklch(0.87 0.19 128)" className="animate-pulse-glow" />
          <text x="200" y="248" textAnchor="middle" fill="currentColor" className="font-semibold text-[9px] tracking-widest">
            GATEWAY_HUB
          </text>
        </g>

        {/* Node 1: IoT Sensor (Top Left) */}
        <g
          className="cursor-pointer"
          onClick={() => setActiveNode("sensor")}
          onMouseEnter={() => setActiveNode("sensor")}
          onMouseLeave={() => setActiveNode(null)}
        >
          <circle cx="80" cy="120" r="22" fill="oklch(0.2 0.005 260)" stroke={activeNode === "sensor" ? "oklch(0.87 0.19 128)" : "currentColor"} strokeWidth="1" strokeOpacity={activeNode === "sensor" ? "1" : "0.5"} />
          {activeNode === "sensor" && <circle cx="80" cy="120" r="22" fill="url(#glow)" />}
          {/* Icon (Thermometer SVG) */}
          <path d="M77 127 A 5 5 0 1 1 83 127 L 83 113 A 3 3 0 1 0 77 113 Z" fill="none" stroke={activeNode === "sensor" ? "oklch(0.87 0.19 128)" : "currentColor"} strokeWidth="1.5" />
          <text x="80" y="152" textAnchor="middle" fill={activeNode === "sensor" ? "oklch(0.87 0.19 128)" : "currentColor"}>
            SENSORS_MQTT
          </text>
        </g>

        {/* Node 2: Database (Top Right) */}
        <g
          className="cursor-pointer"
          onClick={() => setActiveNode("db")}
          onMouseEnter={() => setActiveNode("db")}
          onMouseLeave={() => setActiveNode(null)}
        >
          <circle cx="320" cy="120" r="22" fill="oklch(0.2 0.005 260)" stroke={activeNode === "db" ? "oklch(0.87 0.19 128)" : "currentColor"} strokeWidth="1" strokeOpacity={activeNode === "db" ? "1" : "0.5"} />
          {activeNode === "db" && <circle cx="320" cy="120" r="22" fill="url(#glow)" />}
          {/* Icon (Database cylinder) */}
          <path d="M310 112 A 10 4 0 0 0 330 112 M310 118 A 10 4 0 0 0 330 118 M310 124 A 10 4 0 0 0 330 124 M310 112 L 310 126 A 10 4 0 0 0 330 126 L 330 112" fill="none" stroke={activeNode === "db" ? "oklch(0.87 0.19 128)" : "currentColor"} strokeWidth="1.5" />
          <text x="320" y="152" textAnchor="middle" fill={activeNode === "db" ? "oklch(0.87 0.19 128)" : "currentColor"}>
            POSTGRES_DB
          </text>
        </g>

        {/* Node 3: Cloud Systems (Bottom Left) */}
        <g
          className="cursor-pointer"
          onClick={() => setActiveNode("cloud")}
          onMouseEnter={() => setActiveNode("cloud")}
          onMouseLeave={() => setActiveNode(null)}
        >
          <circle cx="80" cy="280" r="22" fill="oklch(0.2 0.005 260)" stroke={activeNode === "cloud" ? "oklch(0.87 0.19 128)" : "currentColor"} strokeWidth="1" strokeOpacity={activeNode === "cloud" ? "1" : "0.5"} />
          {activeNode === "cloud" && <circle cx="80" cy="280" r="22" fill="url(#glow)" />}
          {/* Icon (Cloud SVG) */}
          <path d="M72 284 A 4 4 0 0 1 72 276 A 6 6 0 0 1 82 273 A 5 5 0 0 1 88 281" fill="none" stroke={activeNode === "cloud" ? "oklch(0.87 0.19 128)" : "currentColor"} strokeWidth="1.5" />
          <text x="80" y="312" textAnchor="middle" fill={activeNode === "cloud" ? "oklch(0.87 0.19 128)" : "currentColor"}>
            CLOUD_API
          </text>
        </g>

        {/* Node 4: Industrial Control (Bottom Right) */}
        <g
          className="cursor-pointer"
          onClick={() => setActiveNode("factory")}
          onMouseEnter={() => setActiveNode("factory")}
          onMouseLeave={() => setActiveNode(null)}
        >
          <circle cx="320" cy="280" r="22" fill="oklch(0.2 0.005 260)" stroke={activeNode === "factory" ? "oklch(0.87 0.19 128)" : "currentColor"} strokeWidth="1" strokeOpacity={activeNode === "factory" ? "1" : "0.5"} />
          {activeNode === "factory" && <circle cx="320" cy="280" r="22" fill="url(#glow)" />}
          {/* Icon (Industrial machine/CPU chip) */}
          <rect x="310" y="270" width="20" height="20" rx="3" fill="none" stroke={activeNode === "factory" ? "oklch(0.87 0.19 128)" : "currentColor"} strokeWidth="1.5" />
          <path d="M315 270 L 315 266 M320 270 L 320 266 M325 270 L 325 266 M310 275 L 306 275 M310 280 L 306 280 M310 285 L 306 285 M330 275 L 334 275 M330 280 L 334 280 M330 285 L 334 285 M315 290 L 315 294 M320 290 L 320 294 M325 290 L 325 294" fill="none" stroke={activeNode === "factory" ? "oklch(0.87 0.19 128)" : "currentColor"} strokeWidth="1" />
          <text x="320" y="312" textAnchor="middle" fill={activeNode === "factory" ? "oklch(0.87 0.19 128)" : "currentColor"}>
            IOT_CONTROLLER
          </text>
        </g>
      </svg>

      {/* Dynamic details overlay card - pointer-events-none added so it doesn't block hover events on SVG elements */}
      <div className="absolute bottom-12 inset-x-4 bg-background/80 backdrop-blur-md border border-border/80 rounded-xl p-3 h-14 transition-all duration-300 flex flex-col justify-center pointer-events-none z-20">
        {activeNode === "hub" && (
          <>
            <div className="text-primary text-[9px] uppercase tracking-wider font-semibold">Gateway Central</div>
            <div className="text-muted-foreground text-[10px]">Gestiona las conexiones y distribuye la telemetría en milisegundos.</div>
          </>
        )}
        {activeNode === "sensor" && (
          <>
            <div className="text-primary text-[9px] uppercase tracking-wider font-semibold">Red de Sensores Modbus/MQTT</div>
            <div className="text-muted-foreground text-[10px]">Lecturas de temperatura, presión y estados físicos desde la planta.</div>
          </>
        )}
        {activeNode === "db" && (
          <>
            <div className="text-primary text-[9px] uppercase tracking-wider font-semibold">Almacenamiento PostgreSQL</div>
            <div className="text-muted-foreground text-[10px]">Bases de datos optimizadas con particionamiento para series temporales.</div>
          </>
        )}
        {activeNode === "cloud" && (
          <>
            <div className="text-primary text-[9px] uppercase tracking-wider font-semibold">Infraestructura AWS/Docker</div>
            <div className="text-muted-foreground text-[10px]">APIs en la nube con escalabilidad horizontal y redundancia garantizada.</div>
          </>
        )}
        {activeNode === "factory" && (
          <>
            <div className="text-primary text-[9px] uppercase tracking-wider font-semibold">Controlador IoT Integrado</div>
            <div className="text-muted-foreground text-[10px]">Dispositivos embebidos para automatización y procesamiento en el Edge.</div>
          </>
        )}
        {!activeNode && (
          <div className="text-muted-foreground text-[10px] text-center italic">
            Coloca el cursor sobre un nodo para inspeccionar los componentes.
          </div>
        )}
      </div>
    </div>
  )
}
