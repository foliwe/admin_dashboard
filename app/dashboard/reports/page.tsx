"use client"

import * as React from "react"
import {
  IconFileDescription,
  IconFileSpreadsheet,
  IconFileTypePdf,
  IconDownload,
  IconCalendar,
  IconClock,
  IconCheck,
  IconLoader,
  IconChartBar,
  IconUsers,
  IconCash,
  IconBuildingBank,
  IconUserShield,
  IconAlertTriangle,
  IconReportAnalytics,
} from "@tabler/icons-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
import { Progress } from "@/components/ui/progress"

type ReportTemplate = {
  id: string
  name: string
  description: string
  category: "financial" | "operational" | "compliance" | "analytics"
  icon: React.ElementType
  formats: string[]
  lastGenerated?: string
  frequency: "daily" | "weekly" | "monthly" | "quarterly" | "on-demand"
}

type GeneratedReport = {
  id: string
  name: string
  generatedAt: string
  generatedBy: string
  format: "pdf" | "xlsx" | "csv"
  size: string
  status: "completed" | "processing" | "failed"
  downloadUrl?: string
}

const reportTemplates: ReportTemplate[] = [
  {
    id: "RPT001",
    name: "Loan Portfolio Summary",
    description: "Comprehensive overview of all active loans, disbursements, and collections",
    category: "financial",
    icon: IconCash,
    formats: ["pdf", "xlsx"],
    lastGenerated: "2024-03-15T08:00:00",
    frequency: "daily",
  },
  {
    id: "RPT002",
    name: "Member Registration Report",
    description: "New member registrations, demographics, and growth trends",
    category: "operational",
    icon: IconUsers,
    formats: ["pdf", "xlsx", "csv"],
    lastGenerated: "2024-03-14T18:00:00",
    frequency: "weekly",
  },
  {
    id: "RPT003",
    name: "Branch Performance Report",
    description: "Comparative analysis of all branches including KPIs and targets",
    category: "analytics",
    icon: IconBuildingBank,
    formats: ["pdf", "xlsx"],
    lastGenerated: "2024-03-10T12:00:00",
    frequency: "monthly",
  },
  {
    id: "RPT004",
    name: "Agent Commission Report",
    description: "Agent performance, commission calculations, and payouts",
    category: "financial",
    icon: IconUserShield,
    formats: ["pdf", "xlsx"],
    lastGenerated: "2024-03-01T09:00:00",
    frequency: "monthly",
  },
  {
    id: "RPT005",
    name: "Delinquency Report",
    description: "Overdue loans, aging analysis, and collection status",
    category: "financial",
    icon: IconAlertTriangle,
    formats: ["pdf", "xlsx"],
    lastGenerated: "2024-03-15T06:00:00",
    frequency: "daily",
  },
  {
    id: "RPT006",
    name: "Regulatory Compliance Report",
    description: "CBK compliance metrics, risk indicators, and audit trail",
    category: "compliance",
    icon: IconReportAnalytics,
    formats: ["pdf"],
    lastGenerated: "2024-03-01T00:00:00",
    frequency: "quarterly",
  },
  {
    id: "RPT007",
    name: "Savings Mobilization Report",
    description: "Savings deposits, withdrawals, and interest accruals",
    category: "financial",
    icon: IconChartBar,
    formats: ["pdf", "xlsx"],
    lastGenerated: "2024-03-14T23:59:00",
    frequency: "daily",
  },
  {
    id: "RPT008",
    name: "Transaction Audit Log",
    description: "Complete audit trail of all financial transactions",
    category: "compliance",
    icon: IconFileDescription,
    formats: ["xlsx", "csv"],
    lastGenerated: "2024-03-15T00:00:00",
    frequency: "daily",
  },
]

const generatedReports: GeneratedReport[] = [
  {
    id: "GEN001",
    name: "Loan Portfolio Summary - March 2024",
    generatedAt: "2024-03-15T08:00:00",
    generatedBy: "System (Scheduled)",
    format: "pdf",
    size: "2.4 MB",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "GEN002",
    name: "Delinquency Report - March 15, 2024",
    generatedAt: "2024-03-15T06:00:00",
    generatedBy: "System (Scheduled)",
    format: "xlsx",
    size: "1.8 MB",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "GEN003",
    name: "Branch Performance Report - Q1 2024",
    generatedAt: "2024-03-15T09:30:00",
    generatedBy: "Admin User",
    format: "pdf",
    size: "0 MB",
    status: "processing",
  },
  {
    id: "GEN004",
    name: "Member Registration Report - Week 11",
    generatedAt: "2024-03-14T18:00:00",
    generatedBy: "System (Scheduled)",
    format: "csv",
    size: "856 KB",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "GEN005",
    name: "Agent Commission Report - February 2024",
    generatedAt: "2024-03-01T09:00:00",
    generatedBy: "Finance Manager",
    format: "xlsx",
    size: "1.2 MB",
    status: "completed",
    downloadUrl: "#",
  },
  {
    id: "GEN006",
    name: "Transaction Audit Log - March 14, 2024",
    generatedAt: "2024-03-15T00:00:00",
    generatedBy: "System (Scheduled)",
    format: "xlsx",
    size: "5.6 MB",
    status: "completed",
    downloadUrl: "#",
  },
]

const scheduledReports = [
  { id: 1, name: "Loan Portfolio Summary", schedule: "Daily at 8:00 AM", nextRun: "2024-03-16T08:00:00", enabled: true },
  { id: 2, name: "Delinquency Report", schedule: "Daily at 6:00 AM", nextRun: "2024-03-16T06:00:00", enabled: true },
  { id: 3, name: "Member Registration Report", schedule: "Weekly on Monday", nextRun: "2024-03-18T08:00:00", enabled: true },
  { id: 4, name: "Branch Performance Report", schedule: "Monthly on 1st", nextRun: "2024-04-01T08:00:00", enabled: true },
  { id: 5, name: "Transaction Audit Log", schedule: "Daily at 12:00 AM", nextRun: "2024-03-16T00:00:00", enabled: true },
]

function ReportTemplateCard({ template, onGenerate }: { template: ReportTemplate; onGenerate: () => void }) {
  const categoryColors = {
    financial: "bg-emerald-500/20 text-emerald-400",
    operational: "bg-blue-500/20 text-blue-400",
    compliance: "bg-purple-500/20 text-purple-400",
    analytics: "bg-amber-500/20 text-amber-400",
  }

  const Icon = template.icon

  return (
    <Card className="hover:border-primary/50 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base">{template.name}</CardTitle>
              <Badge className={`mt-1 ${categoryColors[template.category]}`}>
                {template.category}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{template.description}</p>
        
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <IconClock className="h-3 w-3" />
            {template.frequency}
          </div>
          {template.lastGenerated && (
            <div className="flex items-center gap-1">
              <IconCalendar className="h-3 w-3" />
              Last: {format(new Date(template.lastGenerated), "MMM d, h:mm a")}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            {template.formats.map((fmt) => (
              <Badge key={fmt} variant="outline" className="text-xs">
                {fmt.toUpperCase()}
              </Badge>
            ))}
          </div>
          <Button size="sm" onClick={onGenerate}>
            <IconDownload className="h-4 w-4 mr-1" />
            Generate
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function ReportsPage() {
  const [categoryFilter, setCategoryFilter] = React.useState("all")
  const [generatingReports, setGeneratingReports] = React.useState<Set<string>>(new Set())

  const filteredTemplates = React.useMemo(() => {
    if (categoryFilter === "all") return reportTemplates
    return reportTemplates.filter(t => t.category === categoryFilter)
  }, [categoryFilter])

  const handleGenerateReport = (templateId: string) => {
    setGeneratingReports(prev => new Set(prev).add(templateId))
    // Simulate report generation
    setTimeout(() => {
      setGeneratingReports(prev => {
        const newSet = new Set(prev)
        newSet.delete(templateId)
        return newSet
      })
    }, 3000)
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">Generate and download business reports</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Report Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportTemplates.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Generated Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {generatedReports.filter(r => 
                format(new Date(r.generatedAt), "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd")
              ).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Scheduled Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduledReports.filter(r => r.enabled).length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Processing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-400">
              {generatedReports.filter(r => r.status === "processing").length + generatingReports.size}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="templates" className="w-full">
        <TabsList>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="generated">Generated Reports</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="mt-6">
          <div className="flex items-center gap-4 mb-6">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="financial">Financial</SelectItem>
                <SelectItem value="operational">Operational</SelectItem>
                <SelectItem value="compliance">Compliance</SelectItem>
                <SelectItem value="analytics">Analytics</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template) => (
              <ReportTemplateCard
                key={template.id}
                template={template}
                onGenerate={() => handleGenerateReport(template.id)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="generated" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Generated Reports</CardTitle>
              <CardDescription>Recently generated reports available for download</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Generated At</TableHead>
                    <TableHead>Generated By</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {generatedReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.name}</TableCell>
                      <TableCell>{format(new Date(report.generatedAt), "MMM d, yyyy h:mm a")}</TableCell>
                      <TableCell>{report.generatedBy}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{report.format.toUpperCase()}</Badge>
                      </TableCell>
                      <TableCell>{report.size}</TableCell>
                      <TableCell>
                        {report.status === "completed" ? (
                          <Badge className="bg-emerald-500/20 text-emerald-400">
                            <IconCheck className="h-3 w-3 mr-1" />
                            Completed
                          </Badge>
                        ) : report.status === "processing" ? (
                          <Badge className="bg-amber-500/20 text-amber-400">
                            <IconLoader className="h-3 w-3 mr-1 animate-spin" />
                            Processing
                          </Badge>
                        ) : (
                          <Badge className="bg-red-500/20 text-red-400">Failed</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {report.status === "completed" && (
                          <Button variant="ghost" size="sm">
                            <IconDownload className="h-4 w-4" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>Automated report generation schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Schedule</TableHead>
                    <TableHead>Next Run</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scheduledReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.name}</TableCell>
                      <TableCell>{report.schedule}</TableCell>
                      <TableCell>{format(new Date(report.nextRun), "MMM d, yyyy h:mm a")}</TableCell>
                      <TableCell>
                        <Badge className={report.enabled ? "bg-emerald-500/20 text-emerald-400" : "bg-gray-500/20 text-gray-400"}>
                          {report.enabled ? "Active" : "Disabled"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          {report.enabled ? "Disable" : "Enable"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
