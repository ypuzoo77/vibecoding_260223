import { DashboardHeader } from "@/components/dashboard-header"
import { FleetStats } from "@/components/fleet-stats"
import { VehicleList } from "@/components/vehicle-list"
import { SOCChart } from "@/components/soc-chart"
import { SOHIndicator } from "@/components/soh-indicator"
import { DrivingHistory } from "@/components/driving-history"
import { vehicles, socHistory, drivingHistory } from "@/lib/fleet-data"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <DashboardHeader />
      <main className="flex-1 p-4 md:p-6">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5">
          <FleetStats />
          <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
            <div className="lg:row-span-2">
              <VehicleList vehicles={vehicles} />
            </div>
            <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
              <SOCChart data={socHistory} />
              <SOHIndicator vehicles={vehicles.slice(0, 4)} />
            </div>
            <DrivingHistory records={drivingHistory} />
          </div>
        </div>
      </main>
    </div>
  )
}
