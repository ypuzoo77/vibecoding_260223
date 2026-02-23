"use client"

import { cn } from "@/lib/utils"
import type { Vehicle } from "@/lib/fleet-data"

function getSohStatus(soh: number) {
  if (soh >= 90) return { label: "Excellent", color: "text-primary", barColor: "bg-primary", ringColor: "ring-primary/30" }
  if (soh >= 80) return { label: "Good", color: "text-chart-3", barColor: "bg-chart-3", ringColor: "ring-chart-3/30" }
  if (soh >= 70) return { label: "Fair", color: "text-chart-3", barColor: "bg-chart-3", ringColor: "ring-chart-3/30" }
  return { label: "Degraded", color: "text-chart-4", barColor: "bg-chart-4", ringColor: "ring-chart-4/30" }
}

function CircularProgress({ value, size = 56, strokeWidth = 5, color }: { value: number; size?: number; strokeWidth?: number; color: string }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="transparent"
        stroke="var(--color-border)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="transparent"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="transition-all duration-700 ease-out"
      />
    </svg>
  )
}

export function SOHIndicator({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Battery Health (SOH)
          </h2>
          <p className="text-xs text-muted-foreground">
            Per-vehicle health overview
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4">
        {vehicles.map((vehicle) => {
          const status = getSohStatus(vehicle.soh)
          const circleColor = vehicle.soh >= 90
            ? "var(--color-chart-1)"
            : vehicle.soh >= 80
              ? "var(--color-chart-3)"
              : "var(--color-chart-4)"

          return (
            <div
              key={vehicle.id}
              className="flex items-center gap-3 rounded-lg bg-secondary/40 p-3"
            >
              <div className="relative flex items-center justify-center">
                <CircularProgress value={vehicle.soh} color={circleColor} />
                <span className="absolute font-mono text-xs font-semibold text-foreground">
                  {vehicle.soh}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {vehicle.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {vehicle.model}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        status.barColor
                      )}
                      style={{ width: `${vehicle.soh}%` }}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-medium",
                      status.color
                    )}
                  >
                    {status.label}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-lg font-semibold text-foreground tabular-nums">
                  {vehicle.soh}%
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {vehicle.odometer.toLocaleString()} km
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
