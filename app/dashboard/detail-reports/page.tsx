"use client"

import * as React from "react"
import {
  IconDownload,
  IconPrinter,
  IconCalendar,
  IconFileSpreadsheet,
  IconFileTypePdf,
  IconUsers,
  IconCash,
  IconBuildingBank,
  IconUserShield,
  IconTrendingUp,
  IconTrendingDown,
} from "@tabler/icons-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

// Sample data for reports
const memberReport = [
  { id: "MEM001", name: "John Kamau", branch: "Nairobi Central", joinDate: "2023-01-15", status: "active", totalLoans: 3, totalSavings: 125000 },
  { id: "MEM002", name: "Mary Wanjiku", branch: "Kiambu", joinDate: "2023-02-20", status: "active", totalLoans: 2, totalSavings: 89000 },
  { id: "MEM003", name: "James Ochieng", branch: "Kisumu", joinDate: "2023-03-10", status: "inactive", totalLoans: 1, totalSavings: 15000 },
  { id: "MEM004", name: "Grace Muthoni", branch: "Nakuru", joinDate: "2023-04-05", status: "active", totalLoans: 4, totalSavings: 234000 },
  { id: "MEM005", name: "Peter Njoroge", branch: "Mombasa", joinDate: "2023-05-22", status: "active", totalLoans: 2, totalSavings: 67000 },
]

const loanReport = [
  { id: "LN001", member: "John Kamau", type: "Business", principal: 150000, disbursed: "2024-01-15", status: "active", collected: 84000, balance: 66000 },
  { id: "LN002", member: "Mary Wanjiku", type: "Agricultural", principal: 200000, disbursed: "2023-06-01", status: "completed", collected: 220000, balance: 0 },
  { id: "LN003", member: "James Ochieng", type: "Personal", principal: 50000, disbursed: "2024-02-01", status: "defaulted", collected: 0, balance: 57500 },
  { id: "LN004", member: "Grace Muthoni", type: "Education", principal: 80000, disbursed: "2024-03-15", status: "active", collected: 28800, balance: 57600 },
  { id: "LN005", member: "Peter Njoroge", type: "Emergency", principal: 30000, disbursed: "2024-03-01", status: "active", collected: 17700, balance: 17700 },
]

const branchReport = [
  { branch: "Nairobi Central", members: 1250, activeLoans: 456, totalDisbursed: 45000000, collections: 38500000, savings: 23000000 },
  { branch: "Kiambu", members: 890, activeLoans: 312, totalDisbursed: 31000000, collections: 28000000, savings: 18500000 },
  { branch: "Kisumu", members: 675, activeLoans: 234, totalDisbursed: 22000000, collections: 19500000, savings: 12000000 },
  { branch: "Nakuru", members: 720, activeLoans: 267, totalDisbursed: 26000000, collections: 23000000, savings: 15000000 },
  { branch: "Mombasa", members: 980, activeLoans: 389, totalDisbursed: 38000000, collections: 34500000, savings: 21000000 },
]

const agentReport = [
  { id: "AGT001", name: "Peter Mwangi", branch: "Nairobi Central", members: 245, loans: 89, collections: 8500000, target: 10000000 },
  { id: "AGT002", name: "Jane Njeri", branch: "Kiambu", members: 198, loans: 67, collections: 6200000, target: 7500000 },
  { id: "AGT003", name: "David Otieno", branch: "Kisumu", members: 156, loans: 52, collections: 4800000, target: 6000000 },
  { id: "AGT004", name: "Samuel Kipchoge", branch: "Nakuru", members: 187, loans: 71, collections: 7100000, target: 8000000 },
  { id: "AGT005", name: "Ahmed Hassan", branch: "Mombasa", members: 223, loans: 84, collections: 7900000, target: 9000000 },
]

function ReportSummaryCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  trend 
}: { 
  title: string
  value: string
  change: string
  icon: React.ElementType
  trend: "up" | "down"
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className={`flex items-center gap-1 text-xs ${trend === "up" ? "text-emerald-500" : "text-red-500"}`}>
          {trend === "up" ? <IconTrendingUp className="h-3 w-3" /> : <IconTrendingDown className="h-3 w-3" />}
          {change} from last month
        </div>
      </CardContent>
    </Card>
  )
}

export default function DetailReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = React.useState("this-month")
  const [selectedBranch, setSelectedBranch] = React.useState("all")

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Detail Reports</h1>
          <p className="text-muted-foreground">Comprehensive reports for members, loans, branches, and agents</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <IconPrinter className="h-4 w-4" />
            Print
          </Button>
          <Button variant="outline" className="gap-2">
            <IconFileSpreadsheet className="h-4 w-4" />
            Export Excel
          </Button>
          <Button variant="outline" className="gap-2">
            <IconFileTypePdf className="h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <IconCalendar className="h-4 w-4 text-muted-foreground" />
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="this-week">This Week</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="this-quarter">This Quarter</SelectItem>
              <SelectItem value="this-year">This Year</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Select value={selectedBranch} onValueChange={setSelectedBranch}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select branch" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Branches</SelectItem>
            <SelectItem value="nairobi-central">Nairobi Central</SelectItem>
            <SelectItem value="kiambu">Kiambu</SelectItem>
            <SelectItem value="kisumu">Kisumu</SelectItem>
            <SelectItem value="nakuru">Nakuru</SelectItem>
            <SelectItem value="mombasa">Mombasa</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <ReportSummaryCard
          title="Total Members"
          value="4,515"
          change="+12.5%"
          icon={IconUsers}
          trend="up"
        />
        <ReportSummaryCard
          title="Active Loans"
          value="1,658"
          change="+8.2%"
          icon={IconCash}
          trend="up"
        />
        <ReportSummaryCard
          title="Total Collections"
          value="KES 143.5M"
          change="+15.3%"
          icon={IconBuildingBank}
          trend="up"
        />
        <ReportSummaryCard
          title="Active Agents"
          value="89"
          change="-2.1%"
          icon={IconUserShield}
          trend="down"
        />
      </div>

      <Tabs defaultValue="members" className="w-full">
        <TabsList className="grid w-full grid-cols-4 max-w-lg">
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="loans">Loans</TabsTrigger>
          <TabsTrigger value="branches">Branches</TabsTrigger>
          <TabsTrigger value="agents">Agents</TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Member Report</CardTitle>
              <CardDescription>
                Detailed breakdown of all registered members as of {format(new Date(), "MMMM d, yyyy")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Member ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Branch</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total Loans</TableHead>
                    <TableHead className="text-right">Total Savings</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {memberReport.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">{member.id}</TableCell>
                      <TableCell>{member.name}</TableCell>
                      <TableCell>{member.branch}</TableCell>
                      <TableCell>{new Date(member.joinDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge className={member.status === "active" ? "bg-emerald-500/20 text-emerald-400" : "bg-gray-500/20 text-gray-400"}>
                          {member.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">{member.totalLoans}</TableCell>
                      <TableCell className="text-right">KES {member.totalSavings.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="loans" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Loan Report</CardTitle>
              <CardDescription>
                Comprehensive loan disbursement and collection report
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Loan ID</TableHead>
                    <TableHead>Member</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Principal</TableHead>
                    <TableHead>Disbursed</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Collected</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loanReport.map((loan) => (
                    <TableRow key={loan.id}>
                      <TableCell className="font-medium">{loan.id}</TableCell>
                      <TableCell>{loan.member}</TableCell>
                      <TableCell>{loan.type}</TableCell>
                      <TableCell className="text-right">KES {loan.principal.toLocaleString()}</TableCell>
                      <TableCell>{new Date(loan.disbursed).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge className={
                          loan.status === "active" ? "bg-emerald-500/20 text-emerald-400" :
                          loan.status === "completed" ? "bg-blue-500/20 text-blue-400" :
                          "bg-red-500/20 text-red-400"
                        }>
                          {loan.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">KES {loan.collected.toLocaleString()}</TableCell>
                      <TableCell className="text-right">KES {loan.balance.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branches" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Branch Performance Report</CardTitle>
              <CardDescription>
                Performance metrics for all branches
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Branch</TableHead>
                    <TableHead className="text-right">Members</TableHead>
                    <TableHead className="text-right">Active Loans</TableHead>
                    <TableHead className="text-right">Total Disbursed</TableHead>
                    <TableHead className="text-right">Collections</TableHead>
                    <TableHead className="text-right">Savings</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {branchReport.map((branch) => (
                    <TableRow key={branch.branch}>
                      <TableCell className="font-medium">{branch.branch}</TableCell>
                      <TableCell className="text-right">{branch.members.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{branch.activeLoans.toLocaleString()}</TableCell>
                      <TableCell className="text-right">KES {(branch.totalDisbursed / 1000000).toFixed(1)}M</TableCell>
                      <TableCell className="text-right">KES {(branch.collections / 1000000).toFixed(1)}M</TableCell>
                      <TableCell className="text-right">KES {(branch.savings / 1000000).toFixed(1)}M</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="agents" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Agent Performance Report</CardTitle>
              <CardDescription>
                Individual agent performance and target achievement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Agent ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Branch</TableHead>
                    <TableHead className="text-right">Members</TableHead>
                    <TableHead className="text-right">Loans</TableHead>
                    <TableHead className="text-right">Collections</TableHead>
                    <TableHead className="text-right">Target</TableHead>
                    <TableHead className="text-right">Achievement</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {agentReport.map((agent) => {
                    const achievement = ((agent.collections / agent.target) * 100).toFixed(1)
                    return (
                      <TableRow key={agent.id}>
                        <TableCell className="font-medium">{agent.id}</TableCell>
                        <TableCell>{agent.name}</TableCell>
                        <TableCell>{agent.branch}</TableCell>
                        <TableCell className="text-right">{agent.members}</TableCell>
                        <TableCell className="text-right">{agent.loans}</TableCell>
                        <TableCell className="text-right">KES {(agent.collections / 1000000).toFixed(1)}M</TableCell>
                        <TableCell className="text-right">KES {(agent.target / 1000000).toFixed(1)}M</TableCell>
                        <TableCell className="text-right">
                          <Badge className={
                            parseFloat(achievement) >= 90 ? "bg-emerald-500/20 text-emerald-400" :
                            parseFloat(achievement) >= 70 ? "bg-amber-500/20 text-amber-400" :
                            "bg-red-500/20 text-red-400"
                          }>
                            {achievement}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
