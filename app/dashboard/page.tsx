"use client"

import { StatsCards } from "@/components/stats-cards"
import { LoanDisbursementChart } from "@/components/loan-disbursement-chart"
import { BranchPerformanceChart } from "@/components/branch-performance-chart"
import { RecentActivity } from "@/components/recent-activity"

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s an overview of your microfinance operations.
        </p>
      </div>

      <StatsCards />

      <div className="grid gap-6 lg:grid-cols-2">
        <LoanDisbursementChart />
        <BranchPerformanceChart />
      </div>

      <RecentActivity />
    </div>
  )
}
