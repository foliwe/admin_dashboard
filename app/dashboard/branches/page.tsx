"use client"

import { Building2, MapPin, Phone, Users, TrendingUp, Wallet, Plus } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface Branch {
  id: string
  name: string
  location: string
  phone: string
  manager: string
  members: number
  agents: number
  loanPortfolio: number
  savingsDeposits: number
  monthlyTarget: number
  monthlyAchieved: number
  status: "active" | "inactive"
}

const branches: Branch[] = [
  {
    id: "BR001",
    name: "Nairobi Central",
    location: "Kenyatta Avenue, Nairobi",
    phone: "+254 20 123 4567",
    manager: "James Kimani",
    members: 1250,
    agents: 15,
    loanPortfolio: 45000000,
    savingsDeposits: 32000000,
    monthlyTarget: 5000000,
    monthlyAchieved: 4200000,
    status: "active",
  },
  {
    id: "BR002",
    name: "Kisumu Branch",
    location: "Oginga Odinga Street, Kisumu",
    phone: "+254 57 234 5678",
    manager: "Sarah Ochieng",
    members: 890,
    agents: 12,
    loanPortfolio: 28000000,
    savingsDeposits: 18000000,
    monthlyTarget: 3500000,
    monthlyAchieved: 3800000,
    status: "active",
  },
  {
    id: "BR003",
    name: "Mombasa Branch",
    location: "Moi Avenue, Mombasa",
    phone: "+254 41 345 6789",
    manager: "Ahmed Hassan",
    members: 720,
    agents: 10,
    loanPortfolio: 22000000,
    savingsDeposits: 15000000,
    monthlyTarget: 3000000,
    monthlyAchieved: 2500000,
    status: "active",
  },
  {
    id: "BR004",
    name: "Nakuru Branch",
    location: "Kenyatta Road, Nakuru",
    phone: "+254 51 456 7890",
    manager: "Peter Mwangi",
    members: 650,
    agents: 8,
    loanPortfolio: 18000000,
    savingsDeposits: 12000000,
    monthlyTarget: 2500000,
    monthlyAchieved: 2800000,
    status: "active",
  },
  {
    id: "BR005",
    name: "Eldoret Branch",
    location: "Uganda Road, Eldoret",
    phone: "+254 53 567 8901",
    manager: "Grace Chebet",
    members: 580,
    agents: 7,
    loanPortfolio: 15000000,
    savingsDeposits: 10000000,
    monthlyTarget: 2000000,
    monthlyAchieved: 1900000,
    status: "active",
  },
  {
    id: "BR006",
    name: "Thika Branch",
    location: "Commercial Street, Thika",
    phone: "+254 67 678 9012",
    manager: "David Njoroge",
    members: 420,
    agents: 5,
    loanPortfolio: 12000000,
    savingsDeposits: 8000000,
    monthlyTarget: 1500000,
    monthlyAchieved: 1200000,
    status: "active",
  },
]

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function BranchesPage() {
  const totalMembers = branches.reduce((acc, b) => acc + b.members, 0)
  const totalAgents = branches.reduce((acc, b) => acc + b.agents, 0)
  const totalLoanPortfolio = branches.reduce((acc, b) => acc + b.loanPortfolio, 0)
  const totalSavings = branches.reduce((acc, b) => acc + b.savingsDeposits, 0)

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Branches</h1>
        <p className="text-muted-foreground">
          Manage and monitor all branch operations and performance.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Branches</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{branches.length}</div>
            <p className="text-xs text-muted-foreground">
              {branches.filter(b => b.status === "active").length} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMembers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Across all branches
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Loan Portfolio</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalLoanPortfolio)}</div>
            <p className="text-xs text-muted-foreground">
              Total outstanding loans
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Savings</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalSavings)}</div>
            <p className="text-xs text-muted-foreground">
              Member deposits
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Branch Cards */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">All Branches</h2>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Branch
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {branches.map((branch) => {
          const targetProgress = Math.round((branch.monthlyAchieved / branch.monthlyTarget) * 100)
          const isOverTarget = targetProgress >= 100

          return (
            <Card key={branch.id} className="relative overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{branch.name}</CardTitle>
                      <CardDescription className="text-xs">{branch.id}</CardDescription>
                    </div>
                  </div>
                  <Badge
                    variant={branch.status === "active" ? "default" : "secondary"}
                    className={
                      branch.status === "active"
                        ? "bg-emerald-500/10 text-emerald-600"
                        : ""
                    }
                  >
                    {branch.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{branch.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-3.5 w-3.5" />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    <span>Manager: {branch.manager}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground">Members</p>
                    <p className="text-lg font-semibold">{branch.members.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Agents</p>
                    <p className="text-lg font-semibold">{branch.agents}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Loan Portfolio</p>
                    <p className="text-sm font-medium">{formatCurrency(branch.loanPortfolio)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Savings</p>
                    <p className="text-sm font-medium">{formatCurrency(branch.savingsDeposits)}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Monthly Target</span>
                    <span className={isOverTarget ? "text-emerald-600 font-medium" : "font-medium"}>
                      {targetProgress}%
                    </span>
                  </div>
                  <Progress
                    value={Math.min(targetProgress, 100)}
                    className={`h-2 ${isOverTarget ? "[&>div]:bg-emerald-500" : ""}`}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{formatCurrency(branch.monthlyAchieved)}</span>
                    <span>{formatCurrency(branch.monthlyTarget)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
