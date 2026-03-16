import { IconArrowDownRight, IconArrowUpRight } from "@tabler/icons-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const stats = [
  {
    title: "Total Members",
    value: "12,847",
    change: "+12.5%",
    trend: "up",
    description: "vs last month",
  },
  {
    title: "Active Loans",
    value: "$2.4M",
    change: "+8.2%",
    trend: "up",
    description: "disbursed this month",
  },
  {
    title: "Total Branches",
    value: "48",
    change: "+3",
    trend: "up",
    description: "new branches added",
  },
  {
    title: "Field Agents",
    value: "234",
    change: "-2.4%",
    trend: "down",
    description: "vs last month",
  },
  {
    title: "Repayment Rate",
    value: "94.2%",
    change: "+1.8%",
    trend: "up",
    description: "collection rate",
  },
  {
    title: "Pending Approvals",
    value: "156",
    change: "-12%",
    trend: "down",
    description: "loan applications",
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-border/50 bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <span
              className={`flex items-center text-xs font-medium ${
                stat.trend === "up" ? "text-primary" : "text-destructive"
              }`}
            >
              {stat.trend === "up" ? (
                <IconArrowUpRight className="size-3" />
              ) : (
                <IconArrowDownRight className="size-3" />
              )}
              {stat.change}
            </span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
