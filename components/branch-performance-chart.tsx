"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const chartData = [
  { branch: "Central", members: 2450, loans: 186 },
  { branch: "North", members: 1890, loans: 145 },
  { branch: "South", members: 2100, loans: 167 },
  { branch: "East", members: 1650, loans: 123 },
  { branch: "West", members: 1980, loans: 156 },
  { branch: "Metro", members: 2780, loans: 210 },
]

const chartConfig = {
  members: {
    label: "Members",
    color: "var(--chart-1)",
  },
  loans: {
    label: "Active Loans",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig

export function BranchPerformanceChart() {
  return (
    <Card className="border-border/50 bg-card">
      <CardHeader>
        <CardTitle>Branch Performance</CardTitle>
        <CardDescription>Members and active loans by branch</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={chartData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" horizontal={false} />
            <XAxis type="number" tickLine={false} axisLine={false} />
            <YAxis
              dataKey="branch"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              className="text-xs"
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="members" fill="var(--color-members)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
