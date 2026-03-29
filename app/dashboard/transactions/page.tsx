"use client"

import * as React from "react"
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
  ArrowUpDown,
  ArrowUpRight,
  ChevronDown,
  Download,
  Filter,
  MoreHorizontal,
  Search,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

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

const transactions: Transaction[] = [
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

export const columns: ColumnDef<Transaction>[] = [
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
      const type = row.original.type
      const isCredit = type === "loan_repayment" || type === "savings_deposit" || type === "fee"
      const formatted = new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "XOF",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amount)
      return (
        <div className={`text-right font-medium ${isCredit ? "text-emerald-600" : ""}`}>
          {isCredit ? "+" : "-"}{formatted}
        </div>
      )
    },
  },
  {
    accessorKey: "branch",
    header: "Branch",
    cell: ({ row }) => (
      <Badge variant="outline" className="font-normal">
        {row.getValue("branch")}
      </Badge>
    ),
  },
  {
    accessorKey: "agent",
    header: "Agent",
    cell: ({ row }) => <div>{row.getValue("agent")}</div>,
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
      const date = new Date(row.getValue("date"))
      return (
        <div>
          <div className="text-sm">{date.toLocaleDateString("en-KE")}</div>
          <div className="text-xs text-muted-foreground">
            {date.toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" })}
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge
          variant="secondary"
          className={
            status === "completed"
              ? "bg-emerald-500/10 text-emerald-600"
              : status === "pending"
              ? "bg-amber-500/10 text-amber-600"
              : "bg-red-500/10 text-red-600"
          }
        >
          {status}
        </Badge>
      )
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const transaction = row.original
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(transaction.reference)}
            >
              Copy reference
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View details</DropdownMenuItem>
            <DropdownMenuItem>View member</DropdownMenuItem>
            <DropdownMenuItem>Download receipt</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

export default function TransactionsPage() {
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "date", desc: true }
  ])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [typeFilter, setTypeFilter] = React.useState<string>("all")

  const filteredData = React.useMemo(() => {
    if (typeFilter === "all") return transactions
    return transactions.filter((t) => t.type === typeFilter)
  }, [typeFilter])

  const table = useReactTable({
    data: filteredData,
    columns,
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

  // Calculate summary stats
  const totalDisbursed = transactions
    .filter(t => t.type === "loan_disbursement" && t.status === "completed")
    .reduce((acc, t) => acc + t.amount, 0)
  const totalRepaid = transactions
    .filter(t => t.type === "loan_repayment" && t.status === "completed")
    .reduce((acc, t) => acc + t.amount, 0)
  const totalDeposits = transactions
    .filter(t => t.type === "savings_deposit" && t.status === "completed")
    .reduce((acc, t) => acc + t.amount, 0)

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Transactions</h1>
        <p className="text-muted-foreground">
          View and manage all financial transactions across branches.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Loans Disbursed (Today)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Intl.NumberFormat("fr-FR", {
                style: "currency",
                currency: "XOF",
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(totalDisbursed)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Loan Repayments (Today)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {new Intl.NumberFormat("fr-FR", {
                style: "currency",
                currency: "XOF",
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(totalRepaid)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Savings Deposits (Today)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {new Intl.NumberFormat("en-KE", {
                style: "currency",
                currency: "KES",
              }).format(totalDeposits)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">Transaction History</CardTitle>
              <CardDescription>
                All transactions from all branches and agents.
              </CardDescription>
            </div>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by member or reference..."
                value={(table.getColumn("memberName")?.getFilterValue() as string) ?? ""}
                onChange={(event) =>
                  table.getColumn("memberName")?.setFilterValue(event.target.value)
                }
                className="pl-9"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="loan_disbursement">Loan Disbursement</SelectItem>
                <SelectItem value="loan_repayment">Loan Repayment</SelectItem>
                <SelectItem value="savings_deposit">Savings Deposit</SelectItem>
                <SelectItem value="savings_withdrawal">Savings Withdrawal</SelectItem>
                <SelectItem value="fee">Fees</SelectItem>
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  Columns <ChevronDown className="h-4 w-4" />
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
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No transactions found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between py-4">
            <div className="text-sm text-muted-foreground">
              Showing {table.getRowModel().rows.length} of {filteredData.length} transactions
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
        </CardContent>
      </Card>
    </div>
  )
}
