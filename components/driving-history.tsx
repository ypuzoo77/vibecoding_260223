"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react"
import type { DrivingRecord } from "@/lib/fleet-data"

function getEfficiencyIndicator(efficiency: number) {
  if (efficiency >= 4.5) return { icon: ArrowUpRight, label: "High", className: "text-primary" }
  if (efficiency >= 4.0) return { icon: Minus, label: "Average", className: "text-chart-3" }
  return { icon: ArrowDownRight, label: "Low", className: "text-chart-4" }
}

export function DrivingHistory({ records }: { records: DrivingRecord[] }) {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Driving History
          </h2>
          <p className="text-xs text-muted-foreground">
            Recent trips across fleet
          </p>
        </div>
        <Badge variant="outline" className="text-xs">
          {records.length} trips
        </Badge>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-xs text-muted-foreground font-medium">
                Vehicle
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">
                Driver
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">
                Date
              </TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">
                Time
              </TableHead>
              <TableHead className="text-right text-xs text-muted-foreground font-medium">
                Distance
              </TableHead>
              <TableHead className="text-right text-xs text-muted-foreground font-medium">
                Energy
              </TableHead>
              <TableHead className="text-right text-xs text-muted-foreground font-medium">
                Avg Speed
              </TableHead>
              <TableHead className="text-right text-xs text-muted-foreground font-medium">
                Efficiency
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record) => {
              const effInfo = getEfficiencyIndicator(record.efficiency)
              const EffIcon = effInfo.icon
              return (
                <TableRow key={record.id} className="group">
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {record.vehicleName}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {record.vehicleId.toUpperCase()}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-foreground">
                    {record.driver}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {record.date}
                  </TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground tabular-nums">
                    {record.startTime} - {record.endTime}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm text-foreground tabular-nums">
                    {record.distance} km
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm text-foreground tabular-nums">
                    {record.energyUsed} kWh
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm text-muted-foreground tabular-nums">
                    {record.avgSpeed} km/h
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <EffIcon className={`h-3.5 w-3.5 ${effInfo.className}`} />
                      <span className={`font-mono text-sm tabular-nums ${effInfo.className}`}>
                        {record.efficiency} km/kWh
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
