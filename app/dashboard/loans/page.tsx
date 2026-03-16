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
  ArrowUpDown,
  ChevronDown,
  MoreHorizontal,
  Search,
  Plus,
  FileText,
  Calculator,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

type Loan = {
  id: string
  memberId: string
  memberName: string
  loanType: "personal" | "business" | "agricultural" | "emergency" | "education"
  principal: number
  interestRate: number
  totalAmount: number
  amountPaid: number
  remainingBalance: number
  disbursementDate: string
  dueDate: string
  status: "active" | "completed" | "defaulted" | "pending" | "rejected"
  branch: string
  agent: string
  installments: number
  paidInstallments: number
}

const loans: Loan[] = [
  {
    id: "LN001",
    memberId: "MEM001",
    memberName: "John Kamau",
    loanType: "business",
    principal: 150000,
    interestRate: 12,
    totalAmount: 168000,
    amountPaid: 84000,
    remainingBalance: 84000,
    disbursementDate: "2024-01-15",
    dueDate: "2025-01-15",
    status: "active",
    branch: "Nairobi Central",
    agent: "Peter Mwangi",
    installments: 12,
    paidInstallments: 6,
  },
  {
    id: "LN002",
    memberId: "MEM002",
    memberName: "Mary Wanjiku",
    loanType: "agricultural",
    principal: 200000,
    interestRate: 10,
    totalAmount: 220000,
    amountPaid: 220000,
    remainingBalance: 0,
    disbursementDate: "2023-06-01",
    dueDate: "2024-06-01",
    status: "completed",
    branch: "Kiambu",
    agent: "Jane Njeri",
    installments: 12,
    paidInstallments: 12,
  },
  {
    id: "LN003",
    memberId: "MEM003",
    memberName: "James Ochieng",
    loanType: "personal",
    principal: 50000,
    interestRate: 15,
    totalAmount: 57500,
    amountPaid: 0,
    remainingBalance: 57500,
    disbursementDate: "2024-02-01",
    dueDate: "2024-08-01",
    status: "defaulted",
    branch: "Kisumu",
    agent: "David Otieno",
    installments: 6,
    paidInstallments: 0,
  },
  {
    id: "LN004",
    memberId: "MEM004",
    memberName: "Grace Muthoni",
    loanType: "education",
    principal: 80000,
    interestRate: 8,
    totalAmount: 86400,
    amountPaid: 0,
    remainingBalance: 86400,
    disbursementDate: "",
    dueDate: "",
    status: "pending",
    branch: "Nakuru",
    agent: "Samuel Kipchoge",
    installments: 12,
    paidInstallments: 0,
  },
  {
    id: "LN005",
    memberId: "MEM005",
    memberName: "Peter Njoroge",
    loanType: "emergency",
    principal: 30000,
    interestRate: 18,
    totalAmount: 35400,
    amountPaid: 17700,
    remainingBalance: 17700,
    disbursementDate: "2024-03-01",
    dueDate: "2024-06-01",
    status: "active",
    branch: "Mombasa",
    agent: "Ahmed Hassan",
    installments: 3,
    paidInstallments: 1,
  },
  {
    id: "LN006",
    memberId: "MEM006",
    memberName: "Sarah Akinyi",
    loanType: "business",
    principal: 500000,
    interestRate: 11,
    totalAmount: 555000,
    amountPaid: 277500,
    remainingBalance: 277500,
    disbursementDate: "2023-12-01",
    dueDate: "2024-12-01",
    status: "active",
    branch: "Nairobi West",
    agent: "Peter Mwangi",
    installments: 12,
    paidInstallments: 6,
  },
  {
    id: "LN007",
    memberId: "MEM007",
    memberName: "Daniel Kimani",
    loanType: "agricultural",
    principal: 300000,
    interestRate: 10,
    totalAmount: 330000,
    amountPaid: 0,
    remainingBalance: 330000,
    disbursementDate: "",
    dueDate: "",
    status: "rejected",
    branch: "Eldoret",
    agent: "Wilson Cheruiyot",
    installments: 24,
    paidInstallments: 0,
  },
  {
    id: "LN008",
    memberId: "MEM008",
    memberName: "Lucy Wairimu",
    loanType: "personal",
    principal: 75000,
    interestRate: 14,
    totalAmount: 85500,
    amountPaid: 85500,
    remainingBalance: 0,
    disbursementDate: "2023-08-15",
    dueDate: "2024-02-15",
    status: "completed",
    branch: "Thika",
    agent: "John Mutua",
    installments: 6,
    paidInstallments: 6,
  },
]

const columns: ColumnDef<Loan>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: "Loan ID",
    cell: ({ row }) => <div className="font-medium">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "memberName",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Member
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <div>
        <div className="font-medium">{row.getValue("memberName")}</div>
        <div className="text-xs text-muted-foreground">{row.original.memberId}</div>
      </div>
    ),
  },
  {
    accessorKey: "loanType",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue("loanType") as string
      const colors: Record<string, string> = {
        personal: "bg-blue-500/20 text-blue-400",
        business: "bg-emerald-500/20 text-emerald-400",
        agricultural: "bg-amber-500/20 text-amber-400",
        emergency: "bg-red-500/20 text-red-400",
        education: "bg-purple-500/20 text-purple-400",
      }
      return <Badge className={colors[type]}>{type}</Badge>
    },
  },
  {
    accessorKey: "principal",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Principal
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("principal"))
      return <div className="font-medium">KES {amount.toLocaleString()}</div>
    },
  },
  {
    accessorKey: "remainingBalance",
    header: "Balance",
    cell: ({ row }) => {
      const balance = parseFloat(row.getValue("remainingBalance"))
      return <div className="text-muted-foreground">KES {balance.toLocaleString()}</div>
    },
  },
  {
    accessorKey: "progress",
    header: "Repayment",
    cell: ({ row }) => {
      const paid = row.original.paidInstallments
      const total = row.original.installments
      const percentage = total > 0 ? (paid / total) * 100 : 0
      return (
        <div className="w-24">
          <div className="flex items-center justify-between text-xs mb-1">
            <span>{paid}/{total}</span>
            <span className="text-muted-foreground">{percentage.toFixed(0)}%</span>
          </div>
          <Progress value={percentage} className="h-1.5" />
        </div>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
        active: { color: "bg-emerald-500/20 text-emerald-400", icon: <CheckCircle className="h-3 w-3" /> },
        completed: { color: "bg-blue-500/20 text-blue-400", icon: <CheckCircle className="h-3 w-3" /> },
        defaulted: { color: "bg-red-500/20 text-red-400", icon: <XCircle className="h-3 w-3" /> },
        pending: { color: "bg-amber-500/20 text-amber-400", icon: <Clock className="h-3 w-3" /> },
        rejected: { color: "bg-gray-500/20 text-gray-400", icon: <XCircle className="h-3 w-3" /> },
      }
      const config = statusConfig[status]
      return (
        <Badge className={`gap-1 ${config.color}`}>
          {config.icon}
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "branch",
    header: "Branch",
    cell: ({ row }) => <div className="text-muted-foreground">{row.getValue("branch")}</div>,
  },
  {
    accessorKey: "dueDate",
    header: "Due Date",
    cell: ({ row }) => {
      const date = row.getValue("dueDate") as string
      if (!date) return <span className="text-muted-foreground">-</span>
      return <div className="text-muted-foreground">{new Date(date).toLocaleDateString()}</div>
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const loan = row.original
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
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(loan.id)}>
              Copy loan ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View details</DropdownMenuItem>
            <DropdownMenuItem>View repayments</DropdownMenuItem>
            <DropdownMenuItem>Generate statement</DropdownMenuItem>
            <DropdownMenuItem>Record payment</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

function LoanStats() {
  const totalLoans = loans.length
  const activeLoans = loans.filter(l => l.status === "active").length
  const totalDisbursed = loans.filter(l => l.status !== "rejected" && l.status !== "pending")
    .reduce((sum, l) => sum + l.principal, 0)
  const totalOutstanding = loans.reduce((sum, l) => sum + l.remainingBalance, 0)
  const defaultedLoans = loans.filter(l => l.status === "defaulted").length
  const completedLoans = loans.filter(l => l.status === "completed").length

  const stats = [
    {
      title: "Total Disbursed",
      value: `KES ${(totalDisbursed / 1000000).toFixed(2)}M`,
      description: `${totalLoans - loans.filter(l => l.status === "pending" || l.status === "rejected").length} loans disbursed`,
      icon: <FileText className="h-4 w-4" />,
    },
    {
      title: "Outstanding Balance",
      value: `KES ${(totalOutstanding / 1000000).toFixed(2)}M`,
      description: `${activeLoans} active loans`,
      icon: <Calculator className="h-4 w-4" />,
    },
    {
      title: "Completed Loans",
      value: completedLoans.toString(),
      description: `${((completedLoans / totalLoans) * 100).toFixed(1)}% completion rate`,
      icon: <CheckCircle className="h-4 w-4" />,
    },
    {
      title: "Defaulted Loans",
      value: defaultedLoans.toString(),
      description: `${((defaultedLoans / totalLoans) * 100).toFixed(1)}% default rate`,
      icon: <AlertCircle className="h-4 w-4" />,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className="text-muted-foreground">{stat.icon}</div>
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

export default function LoansPage() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})
  const [statusFilter, setStatusFilter] = React.useState<string>("all")

  const filteredData = React.useMemo(() => {
    if (statusFilter === "all") return loans
    return loans.filter(loan => loan.status === statusFilter)
  }, [statusFilter])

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
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Loan Management</h1>
          <p className="text-muted-foreground">Manage and track all loan applications and disbursements</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Loan Application
        </Button>
      </div>

      <LoanStats />

      <Card>
        <CardHeader>
          <CardTitle>All Loans</CardTitle>
          <CardDescription>Complete list of loan applications and their current status</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full" onValueChange={setStatusFilter}>
            <div className="flex items-center justify-between mb-4">
              <TabsList>
                <TabsTrigger value="all">All Loans</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
                <TabsTrigger value="defaulted">Defaulted</TabsTrigger>
              </TabsList>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search loans..."
                    value={(table.getColumn("memberName")?.getFilterValue() as string) ?? ""}
                    onChange={(event) => table.getColumn("memberName")?.setFilterValue(event.target.value)}
                    className="pl-8 w-[250px]"
                  />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      Columns <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {table.getAllColumns()
                      .filter((column) => column.getCanHide())
                      .map((column) => (
                        <DropdownMenuCheckboxItem
                          key={column.id}
                          className="capitalize"
                          checked={column.getIsVisible()}
                          onCheckedChange={(value) => column.toggleVisibility(!!value)}
                        >
                          {column.id}
                        </DropdownMenuCheckboxItem>
                      ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <TabsContent value="all" className="mt-0">
              <LoanTable table={table} />
            </TabsContent>
            <TabsContent value="active" className="mt-0">
              <LoanTable table={table} />
            </TabsContent>
            <TabsContent value="pending" className="mt-0">
              <LoanTable table={table} />
            </TabsContent>
            <TabsContent value="completed" className="mt-0">
              <LoanTable table={table} />
            </TabsContent>
            <TabsContent value="defaulted" className="mt-0">
              <LoanTable table={table} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

function LoanTable({ table }: { table: ReturnType<typeof useReactTable<Loan>> }) {
  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No loans found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between pt-4">
        <div className="text-sm text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s) selected.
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
    </>
  )
}
