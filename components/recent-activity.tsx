import { IconArrowRight, IconCreditCard, IconUserPlus, IconCash, IconAlertCircle } from "@tabler/icons-react"

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const activities = [
  {
    id: 1,
    type: "loan_disbursed",
    description: "Loan disbursed to Sarah Johnson",
    amount: "$5,000",
    time: "2 minutes ago",
    icon: IconCreditCard,
    status: "success",
  },
  {
    id: 2,
    type: "new_member",
    description: "New member registered: Michael Chen",
    amount: null,
    time: "15 minutes ago",
    icon: IconUserPlus,
    status: "info",
  },
  {
    id: 3,
    type: "repayment",
    description: "Loan repayment received from James Wilson",
    amount: "$850",
    time: "1 hour ago",
    icon: IconCash,
    status: "success",
  },
  {
    id: 4,
    type: "overdue",
    description: "Payment overdue: Account #MF-2847",
    amount: "$1,200",
    time: "2 hours ago",
    icon: IconAlertCircle,
    status: "warning",
  },
  {
    id: 5,
    type: "loan_disbursed",
    description: "Loan disbursed to Emma Davis",
    amount: "$3,500",
    time: "3 hours ago",
    icon: IconCreditCard,
    status: "success",
  },
  {
    id: 6,
    type: "repayment",
    description: "Loan repayment received from Robert Kim",
    amount: "$1,500",
    time: "4 hours ago",
    icon: IconCash,
    status: "success",
  },
]

export function RecentActivity() {
  return (
    <Card className="border-border/50 bg-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest transactions and events</CardDescription>
        </div>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          View all
          <IconArrowRight className="ml-1 size-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-4 rounded-lg p-2 transition-colors hover:bg-secondary/50"
            >
              <div
                className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
                  activity.status === "success"
                    ? "bg-primary/10 text-primary"
                    : activity.status === "warning"
                    ? "bg-warning/10 text-warning"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                <activity.icon className="size-4" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {activity.description}
                </p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
              {activity.amount && (
                <Badge
                  variant={activity.status === "warning" ? "destructive" : "secondary"}
                  className="shrink-0"
                >
                  {activity.amount}
                </Badge>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
