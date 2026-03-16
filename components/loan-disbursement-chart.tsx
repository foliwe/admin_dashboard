"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"

import {
  Card,
  CardAction,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const chartData = [
  { month: "Jan", disbursed: 186000, repaid: 145000 },
  { month: "Feb", disbursed: 305000, repaid: 200000 },
  { month: "Mar", disbursed: 237000, repaid: 180000 },
  { month: "Apr", disbursed: 273000, repaid: 210000 },
  { month: "May", disbursed: 209000, repaid: 190000 },
  { month: "Jun", disbursed: 314000, repaid: 240000 },
  { month: "Jul", disbursed: 256000, repaid: 220000 },
  { month: "Aug", disbursed: 298000, repaid: 250000 },
  { month: "Sep", disbursed: 345000, repaid: 280000 },
  { month: "Oct", disbursed: 378000, repaid: 310000 },
  { month: "Nov", disbursed: 412000, repaid: 340000 },
  { month: "Dec", disbursed: 456000, repaid: 380000 },
]

const chartConfig = {
  disbursed: {
    label: "Disbursed",
    color: "var(--chart-1)",
  },
  repaid: {
    label: "Repaid",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function LoanDisbursementChart() {
  const [timeRange, setTimeRange] = React.useState("12m")

  const filteredData = React.useMemo(() => {
    if (timeRange === "6m") {
      return chartData.slice(-6)
    } else if (timeRange === "3m") {
      return chartData.slice(-3)
    }
    return chartData
  }, [timeRange])

  return (
    <Card className="border-border/50 bg-card">
      <CardHeader>
        <CardTitle>Loan Performance</CardTitle>
        <CardDescription>
          Monthly disbursements vs repayments
        </CardDescription>
        <CardAction>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32" size="sm">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12m">Last 12 months</SelectItem>
              <SelectItem value="6m">Last 6 months</SelectItem>
              <SelectItem value="3m">Last 3 months</SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillDisbursed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-disbursed)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-disbursed)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillRepaid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-repaid)" stopOpacity={0.6} />
                <stop offset="95%" stopColor="var(--color-repaid)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              className="text-xs text-muted-foreground"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `$${value / 1000}k`}
              className="text-xs text-muted-foreground"
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => value}
                  formatter={(value) => `$${Number(value).toLocaleString()}`}
                />
              }
            />
            <Area
              type="monotone"
              dataKey="repaid"
              stroke="var(--color-repaid)"
              fill="url(#fillRepaid)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="disbursed"
              stroke="var(--color-disbursed)"
              fill="url(#fillDisbursed)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
