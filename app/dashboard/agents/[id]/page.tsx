"use client"

import * as React from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  ArrowDownLeft,
  ArrowUpRight,
  ArrowUpDown,
  ChevronLeft,
  Phone,
  Star,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export type Agent = {
  id: string
  name: string
  email: string
  phone: string
  branch: string
  membersServed: number
  transactionsToday: number
  monthlyTarget: number
  monthlyAchieved: number
  rating: number
  status: "active" | "inactive" | "on_leave"
  joinDate: string
  sex?: "male" | "female"
  maritalStatus?: "single" | "divorced" | "widowed"
  childrenBelow18?: number
}

const agentsData: Agent[] = [
  {
    id: "AGT001",
    name: "John Kamau",
    email: "john.kamau@microfinance.co.ke",
    phone: "+254 712 111 222",
    branch: "Nairobi Central",
    membersServed: 156,
    transactionsToday: 12,
    monthlyTarget: 800000,
    monthlyAchieved: 920000,
    rating: 4.8,
    status: "active",
    joinDate: "2021-03-15",
  },
  {
    id: "AGT002",
    name: "Mary Wanjiku",
    email: "mary.wanjiku@microfinance.co.ke",
    phone: "+254 723 222 333",
    branch: "Mombasa Branch",
    membersServed: 134,
    transactionsToday: 8,
    monthlyTarget: 600000,
    monthlyAchieved: 580000,
    rating: 4.5,
    status: "active",
    joinDate: "2022-01-10",
  },
  {
    id: "AGT003",
    name: "Peter Omondi",
    email: "peter.omondi@microfinance.co.ke",
    phone: "+254 734 333 444",
    branch: "Eldoret Branch",
    membersServed: 178,
    transactionsToday: 15,
    monthlyTarget: 700000,
    monthlyAchieved: 850000,
    rating: 4.9,
    status: "active",
    joinDate: "2020-08-22",
  },
  {
    id: "AGT004",
    name: "Sarah Atieno",
    email: "sarah.atieno@microfinance.co.ke",
    phone: "+254 745 444 555",
    branch: "Kisumu Branch",
    membersServed: 145,
    transactionsToday: 10,
    monthlyTarget: 650000,
    monthlyAchieved: 720000,
    rating: 4.7,
    status: "active",
    joinDate: "2021-06-18",
  },
  {
    id: "AGT005",
    name: "Grace Wambui",
    email: "grace.wambui@microfinance.co.ke",
    phone: "+254 756 555 666",
    branch: "Nakuru Branch",
    membersServed: 112,
    transactionsToday: 6,
    monthlyTarget: 500000,
    monthlyAchieved: 450000,
    rating: 4.3,
    status: "active",
    joinDate: "2022-09-05",
  },
  {
    id: "AGT006",
    name: "David Njoroge",
    email: "david.njoroge@microfinance.co.ke",
    phone: "+254 767 666 777",
    branch: "Thika Branch",
    membersServed: 98,
    transactionsToday: 5,
    monthlyTarget: 450000,
    monthlyAchieved: 380000,
    rating: 4.2,
    status: "active",
    joinDate: "2023-02-14",
  },
  {
    id: "AGT007",
    name: "Lucy Njeri",
    email: "lucy.njeri@microfinance.co.ke",
    phone: "+254 778 777 888",
    branch: "Nairobi Central",
    membersServed: 167,
    transactionsToday: 0,
    monthlyTarget: 750000,
    monthlyAchieved: 420000,
    rating: 4.6,
    status: "on_leave",
    joinDate: "2021-11-20",
  },
  {
    id: "AGT008",
    name: "James Kipkoech",
    email: "james.kipkoech@microfinance.co.ke",
    phone: "+254 789 888 999",
    branch: "Eldoret Branch",
    membersServed: 89,
    transactionsToday: 0,
    monthlyTarget: 400000,
    monthlyAchieved: 150000,
    rating: 3.8,
    status: "inactive",
    joinDate: "2023-07-01",
  },
]

export type Transaction = {
  id: string
  type: "loan_disbursement" | "loan_repayment" | "savings_deposit" | "savings_withdrawal" | "fee"
  amount: number
  memberId: string
  memberName: string
  branch: string
  agent: string
  status: "completed" | "pending" | "failed"
  date: string
  reference: string
}

const transactionsData: Transaction[] = [
  {
    id: "TXN001",
    type: "loan_disbursement",
    amount: 50000,
    memberId: "MEM001",
    memberName: "Grace Mwangi",
    branch: "Nairobi Central",
    agent: "John Kamau",
    status: "completed",
    date: "2024-03-15T10:30:00",
    reference: "LD-2024-001234",
  },
  {
    id: "TXN002",
    type: "loan_repayment",
    amount: 5500,
    memberId: "MEM003",
    memberName: "Faith Njeri",
    branch: "Mombasa Branch",
    agent: "Mary Wanjiku",
    status: "completed",
    date: "2024-03-15T09:45:00",
    reference: "LR-2024-005678",
  },
  {
    id: "TXN003",
    type: "savings_deposit",
    amount: 10000,
    memberId: "MEM005",
    memberName: "Mary Akinyi",
    branch: "Eldoret Branch",
    agent: "Peter Omondi",
    status: "completed",
    date: "2024-03-15T11:20:00",
    reference: "SD-2024-009012",
  },
  {
    id: "TXN004",
    type: "savings_withdrawal",
    amount: 15000,
    memberId: "MEM002",
    memberName: "John Ochieng",
    branch: "Kisumu Branch",
    agent: "Sarah Atieno",
    status: "pending",
    date: "2024-03-15T12:00:00",
    reference: "SW-2024-003456",
  },
  {
    id: "TXN005",
    type: "loan_repayment",
    amount: 8000,
    memberId: "MEM006",
    memberName: "James Mutua",
    branch: "Nairobi Central",
    agent: "John Kamau",
    status: "completed",
    date: "2024-03-15T08:30:00",
    reference: "LR-2024-007890",
  },
  {
    id: "TXN006",
    type: "fee",
    amount: 500,
    memberId: "MEM007",
    memberName: "Susan Wanjiku",
    branch: "Thika Branch",
    agent: "David Njoroge",
    status: "completed",
    date: "2024-03-14T16:45:00",
    reference: "FE-2024-001122",
  },
  {
    id: "TXN007",
    type: "loan_disbursement",
    amount: 75000,
    memberId: "MEM009",
    memberName: "Lucy Chebet",
    branch: "Eldoret Branch",
    agent: "Peter Omondi",
    status: "completed",
    date: "2024-03-14T14:20:00",
    reference: "LD-2024-003344",
  },
  {
    id: "TXN008",
    type: "savings_deposit",
    amount: 25000,
    memberId: "MEM008",
    memberName: "David Otieno",
    branch: "Kisumu Branch",
    agent: "Sarah Atieno",
    status: "completed",
    date: "2024-03-14T13:10:00",
    reference: "SD-2024-005566",
  },
  {
    id: "TXN009",
    type: "loan_repayment",
    amount: 12000,
    memberId: "MEM010",
    memberName: "Michael Kiprop",
    branch: "Nakuru Branch",
    agent: "Grace Wambui",
    status: "failed",
    date: "2024-03-14T11:55:00",
    reference: "LR-2024-007788",
  },
  {
    id: "TXN010",
    type: "savings_deposit",
    amount: 5000,
    memberId: "MEM004",
    memberName: "Peter Kamau",
    branch: "Nakuru Branch",
    agent: "Grace Wambui",
    status: "completed",
    date: "2024-03-14T10:30:00",
    reference: "SD-2024-009900",
  },
]

const typeConfig = {
  loan_disbursement: { label: "Loan Disbursement", color: "bg-blue-500/10 text-blue-600", icon: ArrowUpRight },
  loan_repayment: { label: "Loan Repayment", color: "bg-emerald-500/10 text-emerald-600", icon: ArrowDownLeft },
  savings_deposit: { label: "Savings Deposit", color: "bg-emerald-500/10 text-emerald-600", icon: ArrowDownLeft },
  savings_withdrawal: { label: "Savings Withdrawal", color: "bg-amber-500/10 text-amber-600", icon: ArrowUpRight },
  fee: { label: "Fee", color: "bg-slate-500/10 text-slate-600", icon: ArrowDownLeft },
}

const transactionColumns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "reference",
    header: "Reference",
    cell: ({ row }) => (
      <div className="font-mono text-sm">{row.getValue("reference")}</div>
    ),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue("type") as keyof typeof typeConfig
      const config = typeConfig[type]
      const Icon = config.icon
      return (
        <div className="flex items-center gap-2">
          <div className={`flex h-7 w-7 items-center justify-center rounded-full ${config.color}`}>
            <Icon className="h-3.5 w-3.5" />
          </div>
          <span className="text-sm">{config.label}</span>
        </div>
      )
    },
  },
  {
    accessorKey: "memberName",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="-ml-4"
        >
          Member
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => (
      <div>
        <div className="font-medium">{row.getValue("memberName")}</div>
        <div className="text-xs text-muted-foreground">{row.original.memberId}</div>
      </div>
    ),
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"))
      const formatted = new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "XOF",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amount)
      return <div className="text-right font-medium">{formatted}</div>
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge
          variant={
            status === "completed"
              ? "default"
              : status === "pending"
              ? "secondary"
              : "outline"
          }
          className={
            status === "completed"
              ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20"
              : status === "pending"
              ? "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"
              : "bg-red-500/10 text-red-600 hover:bg-red-500/20"
          }
        >
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "date",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="-ml-4"
        >
          Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const date = new Date(row.getValue("date") as string)
      return (
        <div>
          <div>{date.toLocaleDateString()}</div>
          <div className="text-xs text-muted-foreground">{date.toLocaleTimeString()}</div>
        </div>
      )
    },
  },
]

function TransactionsTable({ agentName }: { agentName: string }) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})

  const filteredTransactions = transactionsData.filter(t => t.agent === agentName)

  const table = useReactTable({
    data: filteredTransactions,
    columns: transactionColumns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
    },
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Input
            placeholder="Search by reference or member..."
            value={(table.getColumn("reference")?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn("reference")?.setFilterValue(event.target.value)
            }
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              Columns
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                )
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={transactionColumns.length}
                  className="h-24 text-center"
                >
                  No transactions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount() || 1}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function AgentProfilePage() {
  const params = useParams()
  const agentId = params.id as string

  const agent = agentsData.find(a => a.id === agentId)

  if (!agent) {
    return (
      <div className="flex flex-1 flex-col gap-6 p-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/agents">
            <Button variant="ghost" className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
        </div>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Agent not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const agentInitials = agent.name.split(" ").map(n => n[0]).join("")
  const performance = Math.round((agent.monthlyAchieved / agent.monthlyTarget) * 100)
  const isOverTarget = performance >= 100

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/agents">
          <Button variant="ghost" className="gap-2">
            <ChevronLeft className="h-4 w-4" />
            Back
          </Button>
        </Link>
      </div>

      {/* Agent Information Card */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                  {agentInitials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <CardTitle className="text-2xl">{agent.name}</CardTitle>
                <CardDescription className="text-base">{agent.id}</CardDescription>
              </div>
            </div>
            <Badge
              className={
                agent.status === "active"
                  ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20"
                  : agent.status === "on_leave"
                  ? "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"
                  : "bg-muted text-muted-foreground"
              }
            >
              {agent.status === "on_leave" ? "On Leave" : agent.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Email</p>
              <p className="text-sm">{agent.email}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Phone</p>
              <div className="flex items-center gap-1.5 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                {agent.phone}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Branch</p>
              <p className="text-sm">{agent.branch}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Join Date</p>
              <p className="text-sm">{new Date(agent.joinDate).toLocaleDateString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Members Served</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{agent.membersServed}</div>
            <p className="text-xs text-muted-foreground mt-1">Active clients</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Today&apos;s Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{agent.transactionsToday}</div>
            <p className="text-xs text-muted-foreground mt-1">Completed today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Monthly Target</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performance}%</div>
            <p className="text-xs text-muted-foreground mt-1">of {formatCurrency(agent.monthlyTarget)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              <span className="text-2xl font-bold">{agent.rating.toFixed(1)}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Performance rating</p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Performance Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Performance</CardTitle>
          <CardDescription>Target vs Achieved</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm font-medium">Progress</span>
              <span className={`font-semibold ${isOverTarget ? "text-emerald-600" : ""}`}>
                {performance}% • {formatCurrency(agent.monthlyAchieved)} / {formatCurrency(agent.monthlyTarget)}
              </span>
            </div>
            <Progress
              value={Math.min(performance, 100)}
              className={`h-2.5 ${isOverTarget ? "[&>div]:bg-emerald-500" : ""}`}
            />
          </div>
        </CardContent>
      </Card>

      {/* Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
          <CardDescription>All transactions processed by {agent.name}</CardDescription>
        </CardHeader>
        <CardContent>
          <TransactionsTable agentName={agent.name} />
        </CardContent>
      </Card>
    </div>
  )
}
