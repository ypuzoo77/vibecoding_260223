"use client"

import {
  Car,
  BatteryCharging,
  Gauge,
  Route,
} from "lucide-react"

const stats = [
  {
    label: "Active Vehicles",
    value: "4",
    sub: "of 6 total",
    icon: Car,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Avg. Charge",
    value: "63%",
    sub: "+8% from yesterday",
    icon: BatteryCharging,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
  },
  {
    label: "Fleet SOH",
    value: "93%",
    sub: "All within spec",
    icon: Gauge,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    label: "Distance Today",
    value: "209 km",
    sub: "Across fleet",
    icon: Route,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
]

export function FleetStats() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
        >
          <div className={`rounded-lg ${stat.bgColor} p-2.5`}>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className="text-xl font-semibold text-foreground tracking-tight">
              {stat.value}
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              {stat.sub}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
