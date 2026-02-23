"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type { SOCDataPoint } from "@/lib/fleet-data"

const chartConfig = {
  vehicle1: {
    label: "Alpha-01",
    color: "var(--color-chart-1)",
  },
  vehicle2: {
    label: "Alpha-02",
    color: "var(--color-chart-2)",
  },
  vehicle3: {
    label: "Beta-01",
    color: "var(--color-chart-3)",
  },
} satisfies ChartConfig

export function SOCChart({ data }: { data: SOCDataPoint[] }) {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            State of Charge
          </h2>
          <p className="text-xs text-muted-foreground">
            24-hour SOC trend across fleet
          </p>
        </div>
        <span className="rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground">
          Today
        </span>
      </div>
      <div className="p-4">
        <ChartContainer config={chartConfig} className="aspect-auto h-[260px] w-full">
          <AreaChart
            data={data}
            margin={{ top: 4, right: 4, bottom: 0, left: -20 }}
          >
            <defs>
              <linearGradient id="fillV1" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-chart-1)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-chart-1)"
                  stopOpacity={0.02}
                />
              </linearGradient>
              <linearGradient id="fillV2" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-chart-2)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-chart-2)"
                  stopOpacity={0.02}
                />
              </linearGradient>
              <linearGradient id="fillV3" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-chart-3)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-chart-3)"
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--color-border)"
            />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={11}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={11}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => `Time: ${value}`}
                  formatter={(value, name) => [
                    <span key={name} className="font-mono tabular-nums">{`${value}%`}</span>,
                    name,
                  ]}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              type="monotone"
              dataKey="vehicle1"
              stroke="var(--color-chart-1)"
              strokeWidth={2}
              fill="url(#fillV1)"
            />
            <Area
              type="monotone"
              dataKey="vehicle2"
              stroke="var(--color-chart-2)"
              strokeWidth={2}
              fill="url(#fillV2)"
            />
            <Area
              type="monotone"
              dataKey="vehicle3"
              stroke="var(--color-chart-3)"
              strokeWidth={2}
              fill="url(#fillV3)"
            />
          </AreaChart>
        </ChartContainer>
      </div>
    </div>
  )
}
