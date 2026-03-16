"use client"

import * as React from "react"
import {
  IconAlertTriangle,
  IconAlertCircle,
  IconShieldCheck,
  IconEye,
  IconBan,
  IconCheck,
  IconClock,
  IconFilter,
  IconSearch,
  IconRefresh,
} from "@tabler/icons-react"
import { format, formatDistanceToNow } from "date-fns"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"

type FraudAlert = {
  id: string
  type: "suspicious_transaction" | "identity_fraud" | "multiple_accounts" | "unusual_activity" | "document_forgery"
  severity: "critical" | "high" | "medium" | "low"
  status: "open" | "investigating" | "resolved" | "dismissed"
  memberId: string
  memberName: string
  branch: string
  description: string
  amount?: number
  detectedAt: string
  assignedTo?: string
  details: {
    riskScore: number
    indicators: string[]
    relatedTransactions?: string[]
    notes?: string
  }
}

const fraudAlerts: FraudAlert[] = [
  {
    id: "FRD001",
    type: "suspicious_transaction",
    severity: "critical",
    status: "open",
    memberId: "MEM089",
    memberName: "David Mutua",
    branch: "Nairobi Central",
    description: "Multiple large withdrawals within 24 hours exceeding normal pattern",
    amount: 850000,
    detectedAt: "2024-03-15T08:30:00",
    details: {
      riskScore: 95,
      indicators: [
        "5 withdrawals totaling KES 850,000 in 24 hours",
        "All transactions from different ATM locations",
        "Account normally has max 2 transactions per week",
        "Geographic anomaly detected"
      ],
      relatedTransactions: ["TXN78901", "TXN78902", "TXN78903", "TXN78904", "TXN78905"]
    }
  },
  {
    id: "FRD002",
    type: "identity_fraud",
    severity: "high",
    status: "investigating",
    memberId: "MEM156",
    memberName: "Grace Atieno",
    branch: "Kisumu",
    description: "Suspected identity theft - loan application with mismatched documents",
    amount: 200000,
    detectedAt: "2024-03-14T14:22:00",
    assignedTo: "Security Team",
    details: {
      riskScore: 82,
      indicators: [
        "ID photo does not match branch visit photo",
        "Phone number recently changed",
        "Address verification failed",
        "Employment details cannot be verified"
      ],
      notes: "Member claims documents were stolen. Verification in progress."
    }
  },
  {
    id: "FRD003",
    type: "multiple_accounts",
    severity: "medium",
    status: "investigating",
    memberId: "MEM234",
    memberName: "Peter Kamau",
    branch: "Kiambu",
    description: "Same individual operating multiple accounts with different IDs",
    detectedAt: "2024-03-13T09:15:00",
    assignedTo: "Compliance Officer",
    details: {
      riskScore: 68,
      indicators: [
        "Biometric match with MEM456 (99.2% confidence)",
        "Same phone number registered to both accounts",
        "Similar transaction patterns",
        "Both accounts opened within 30 days"
      ],
      relatedTransactions: ["TXN67890", "TXN67891"]
    }
  },
  {
    id: "FRD004",
    type: "unusual_activity",
    severity: "low",
    status: "resolved",
    memberId: "MEM345",
    memberName: "Sarah Wangui",
    branch: "Nakuru",
    description: "Sudden increase in transaction frequency and amounts",
    amount: 120000,
    detectedAt: "2024-03-10T16:45:00",
    assignedTo: "Branch Manager",
    details: {
      riskScore: 45,
      indicators: [
        "Transaction volume increased 300% in last month",
        "New business account opened",
        "All transactions verified as legitimate business activity"
      ],
      notes: "False positive - member started new business. Alert dismissed."
    }
  },
  {
    id: "FRD005",
    type: "document_forgery",
    severity: "critical",
    status: "open",
    memberId: "MEM567",
    memberName: "James Odhiambo",
    branch: "Mombasa",
    description: "Submitted forged salary slip for loan application",
    amount: 500000,
    detectedAt: "2024-03-15T11:00:00",
    details: {
      riskScore: 92,
      indicators: [
        "Employer company does not exist in registry",
        "Document metadata shows editing software used",
        "Salary amount inconsistent with stated job title",
        "Bank statement does not show salary deposits"
      ]
    }
  },
  {
    id: "FRD006",
    type: "suspicious_transaction",
    severity: "high",
    status: "dismissed",
    memberId: "MEM678",
    memberName: "Lucy Njeri",
    branch: "Thika",
    description: "Large international transfer to unknown recipient",
    amount: 350000,
    detectedAt: "2024-03-08T13:30:00",
    details: {
      riskScore: 75,
      indicators: [
        "First international transfer from this account",
        "Recipient not in contact list",
        "Transfer exceeded typical transaction size"
      ],
      notes: "Verified - member paying for child's overseas education. Legitimate transaction."
    }
  },
]

function AlertCard({ alert, onViewDetails }: { alert: FraudAlert; onViewDetails: () => void }) {
  const severityColors = {
    critical: "bg-red-500/20 text-red-400 border-red-500/30",
    high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    medium: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    low: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  }

  const statusColors = {
    open: "bg-red-500/20 text-red-400",
    investigating: "bg-amber-500/20 text-amber-400",
    resolved: "bg-emerald-500/20 text-emerald-400",
    dismissed: "bg-gray-500/20 text-gray-400",
  }

  const typeIcons = {
    suspicious_transaction: IconAlertTriangle,
    identity_fraud: IconAlertCircle,
    multiple_accounts: IconAlertCircle,
    unusual_activity: IconClock,
    document_forgery: IconAlertTriangle,
  }

  const TypeIcon = typeIcons[alert.type]

  return (
    <Card className={`border ${alert.severity === "critical" ? "border-red-500/30" : ""}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${severityColors[alert.severity]}`}>
              <TypeIcon className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-base">{alert.id}</CardTitle>
              <CardDescription className="text-xs">
                {formatDistanceToNow(new Date(alert.detectedAt), { addSuffix: true })}
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={severityColors[alert.severity]}>
              {alert.severity}
            </Badge>
            <Badge className={statusColors[alert.status]}>
              {alert.status}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{alert.description}</p>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Member:</span>
            <p className="font-medium">{alert.memberName}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Branch:</span>
            <p className="font-medium">{alert.branch}</p>
          </div>
          {alert.amount && (
            <div>
              <span className="text-muted-foreground">Amount:</span>
              <p className="font-medium">KES {alert.amount.toLocaleString()}</p>
            </div>
          )}
          <div>
            <span className="text-muted-foreground">Risk Score:</span>
            <p className={`font-medium ${
              alert.details.riskScore >= 80 ? "text-red-400" :
              alert.details.riskScore >= 60 ? "text-amber-400" :
              "text-emerald-400"
            }`}>
              {alert.details.riskScore}/100
            </p>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          {alert.assignedTo ? (
            <span className="text-xs text-muted-foreground">Assigned to: {alert.assignedTo}</span>
          ) : (
            <span className="text-xs text-muted-foreground">Unassigned</span>
          )}
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onViewDetails}>
              <IconEye className="h-4 w-4 mr-1" />
              Details
            </Button>
            {alert.status === "open" && (
              <>
                <Button variant="outline" size="sm">
                  <IconShieldCheck className="h-4 w-4 mr-1" />
                  Investigate
                </Button>
                <Button variant="destructive" size="sm">
                  <IconBan className="h-4 w-4 mr-1" />
                  Block
                </Button>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function AlertDetailsDialog({ alert, open, onOpenChange }: { alert: FraudAlert | null; open: boolean; onOpenChange: (open: boolean) => void }) {
  if (!alert) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <IconAlertTriangle className="h-5 w-5 text-amber-500" />
            Fraud Alert Details - {alert.id}
          </DialogTitle>
          <DialogDescription>
            Detected on {format(new Date(alert.detectedAt), "MMMM d, yyyy 'at' h:mm a")}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Member</label>
              <p className="font-medium">{alert.memberName} ({alert.memberId})</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Branch</label>
              <p className="font-medium">{alert.branch}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Alert Type</label>
              <p className="font-medium capitalize">{alert.type.replace(/_/g, " ")}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Risk Score</label>
              <p className={`font-medium ${
                alert.details.riskScore >= 80 ? "text-red-400" :
                alert.details.riskScore >= 60 ? "text-amber-400" :
                "text-emerald-400"
              }`}>
                {alert.details.riskScore}/100
              </p>
            </div>
          </div>

          <Separator />

          <div>
            <label className="text-sm text-muted-foreground">Description</label>
            <p className="mt-1">{alert.description}</p>
          </div>

          <div>
            <label className="text-sm text-muted-foreground">Risk Indicators</label>
            <ul className="mt-2 space-y-2">
              {alert.details.indicators.map((indicator, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <IconAlertCircle className="h-4 w-4 mt-0.5 text-amber-500 shrink-0" />
                  {indicator}
                </li>
              ))}
            </ul>
          </div>

          {alert.details.relatedTransactions && (
            <div>
              <label className="text-sm text-muted-foreground">Related Transactions</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {alert.details.relatedTransactions.map((txn) => (
                  <Badge key={txn} variant="outline">{txn}</Badge>
                ))}
              </div>
            </div>
          )}

          {alert.details.notes && (
            <div>
              <label className="text-sm text-muted-foreground">Investigation Notes</label>
              <p className="mt-1 text-sm bg-muted p-3 rounded-md">{alert.details.notes}</p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {alert.status === "open" && (
            <>
              <Button variant="outline">
                <IconShieldCheck className="h-4 w-4 mr-2" />
                Start Investigation
              </Button>
              <Button variant="destructive">
                <IconBan className="h-4 w-4 mr-2" />
                Block Account
              </Button>
            </>
          )}
          {alert.status === "investigating" && (
            <>
              <Button variant="outline">
                <IconCheck className="h-4 w-4 mr-2" />
                Mark Resolved
              </Button>
              <Button variant="secondary">
                Dismiss Alert
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default function FraudAlertsPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [severityFilter, setSeverityFilter] = React.useState("all")
  const [statusFilter, setStatusFilter] = React.useState("all")
  const [selectedAlert, setSelectedAlert] = React.useState<FraudAlert | null>(null)
  const [dialogOpen, setDialogOpen] = React.useState(false)

  const filteredAlerts = React.useMemo(() => {
    return fraudAlerts.filter(alert => {
      const matchesSearch = alert.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesSeverity = severityFilter === "all" || alert.severity === severityFilter
      const matchesStatus = statusFilter === "all" || alert.status === statusFilter
      return matchesSearch && matchesSeverity && matchesStatus
    })
  }, [searchQuery, severityFilter, statusFilter])

  const alertCounts = {
    total: fraudAlerts.length,
    critical: fraudAlerts.filter(a => a.severity === "critical").length,
    open: fraudAlerts.filter(a => a.status === "open").length,
    investigating: fraudAlerts.filter(a => a.status === "investigating").length,
  }

  const handleViewDetails = (alert: FraudAlert) => {
    setSelectedAlert(alert)
    setDialogOpen(true)
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fraud Alerts</h1>
          <p className="text-muted-foreground">Monitor and investigate suspicious activities</p>
        </div>
        <Button className="gap-2">
          <IconRefresh className="h-4 w-4" />
          Refresh Alerts
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{alertCounts.total}</div>
          </CardContent>
        </Card>
        <Card className="border-red-500/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-400">Critical</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-400">{alertCounts.critical}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Open</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{alertCounts.open}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Investigating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{alertCounts.investigating}</div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search alerts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severity</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="investigating">Investigating</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
            <SelectItem value="dismissed">Dismissed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Alerts</TabsTrigger>
          <TabsTrigger value="critical">Critical</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="investigating">Investigating</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {filteredAlerts.map((alert) => (
              <AlertCard 
                key={alert.id} 
                alert={alert} 
                onViewDetails={() => handleViewDetails(alert)}
              />
            ))}
          </div>
          {filteredAlerts.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No alerts match your filters
            </div>
          )}
        </TabsContent>

        <TabsContent value="critical" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {filteredAlerts.filter(a => a.severity === "critical").map((alert) => (
              <AlertCard 
                key={alert.id} 
                alert={alert} 
                onViewDetails={() => handleViewDetails(alert)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="open" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {filteredAlerts.filter(a => a.status === "open").map((alert) => (
              <AlertCard 
                key={alert.id} 
                alert={alert} 
                onViewDetails={() => handleViewDetails(alert)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="investigating" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {filteredAlerts.filter(a => a.status === "investigating").map((alert) => (
              <AlertCard 
                key={alert.id} 
                alert={alert} 
                onViewDetails={() => handleViewDetails(alert)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <AlertDetailsDialog
        alert={selectedAlert}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  )
}
