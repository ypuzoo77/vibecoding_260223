"use client"

import { useState } from "react"
import {
  BatteryCharging,
  Car,
  Wrench,
  ParkingSquare,
  MapPin,
  Fuel,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import type { Vehicle } from "@/lib/fleet-data"

const statusConfig = {
  driving: {
    label: "Driving",
    icon: Car,
    className: "bg-primary/15 text-primary border-primary/30",
  },
  charging: {
    label: "Charging",
    icon: BatteryCharging,
    className: "bg-chart-2/15 text-chart-2 border-chart-2/30",
  },
  idle: {
    label: "Idle",
    icon: ParkingSquare,
    className: "bg-chart-3/15 text-chart-3 border-chart-3/30",
  },
  maintenance: {
    label: "Service",
    icon: Wrench,
    className: "bg-chart-4/15 text-chart-4 border-chart-4/30",
  },
}

function getSocColor(soc: number) {
  if (soc >= 60) return "bg-primary"
  if (soc >= 30) return "bg-chart-3"
  return "bg-chart-4"
}

export function VehicleList({ vehicles }: { vehicles: Vehicle[] }) {
  const [selectedId, setSelectedId] = useState<string>(vehicles[0]?.id ?? "")

  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold text-foreground">
          Vehicles
        </h2>
        <span className="text-xs text-muted-foreground">
          {vehicles.length} total
        </span>
      </div>
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-1 p-2">
          {vehicles.map((vehicle) => {
            const config = statusConfig[vehicle.status]
            const StatusIcon = config.icon
            const isSelected = selectedId === vehicle.id
            return (
              <button
                type="button"
                key={vehicle.id}
                onClick={() => setSelectedId(vehicle.id)}
                className={cn(
                  "flex w-full flex-col gap-2.5 rounded-lg p-3 text-left transition-colors",
                  isSelected
                    ? "bg-secondary/80 ring-1 ring-primary/30"
                    : "hover:bg-secondary/50"
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {vehicle.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {vehicle.model}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "ml-2 shrink-0 gap-1 text-[10px] px-1.5 py-0.5",
                      config.className
                    )}
                  >
                    <StatusIcon className="h-2.5 w-2.5" />
                    {config.label}
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex flex-1 items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          getSocColor(vehicle.soc)
                        )}
                        style={{ width: `${vehicle.soc}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-medium text-foreground tabular-nums">
                      {vehicle.soc}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Fuel className="h-3 w-3" />
                    {vehicle.range} km
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {vehicle.lastUpdated}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </ScrollArea>
    </div>
  )
}
