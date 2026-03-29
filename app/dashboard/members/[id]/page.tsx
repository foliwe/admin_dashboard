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
  ChevronDown,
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

// Member data from members page
export type Member = {
  id: string
  name: string
  email: string
  phone: string
  branch: string
  loanBalance: number
  savingsBalance: number
  status: "active" | "inactive" | "pending"
  joinDate: string
  sex?: "male" | "female"
  maritalStatus?: "single" | "divorced" | "widowed"
  childrenBelow18?: number
  memberType?: "personal" | "business"
  businessName?: string
  businessAddress?: string
  businessPhone?: string
  taxNumber?: string
  managerPhone?: string
}

const membersData: Member[] = [
  {
    id: "MEM001",
    name: "Grace Mwangi",
    email: "grace.mwangi@email.com",
    phone: "+254 712 345 678",
    branch: "Nairobi Central",
    loanBalance: 45000,
    savingsBalance: 12500,
    status: "active",
    joinDate: "2023-01-15",
  },
  {
    id: "MEM002",
    name: "John Ochieng",
    email: "john.ochieng@email.com",
    phone: "+254 723 456 789",
    branch: "Kisumu Branch",
    loanBalance: 0,
    savingsBalance: 35000,
    status: "active",
    joinDate: "2022-08-20",
  },
  {
    id: "MEM003",
    name: "Faith Njeri",
    email: "faith.njeri@email.com",
    phone: "+254 734 567 890",
    branch: "Mombasa Branch",
    loanBalance: 120000,
    savingsBalance: 8500,
    status: "active",
    joinDate: "2023-03-10",
  },
  {
    id: "MEM004",
    name: "Peter Kamau",
    email: "peter.kamau@email.com",
    phone: "+254 745 678 901",
    branch: "Nakuru Branch",
    loanBalance: 25000,
    savingsBalance: 5000,
    status: "pending",
    joinDate: "2024-01-05",
  },
  {
    id: "MEM005",
    name: "Mary Akinyi",
    email: "mary.akinyi@email.com",
    phone: "+254 756 789 012",
    branch: "Eldoret Branch",
    loanBalance: 0,
    savingsBalance: 62000,
    status: "active",
    joinDate: "2021-11-30",
  },
  {
    id: "MEM006",
    name: "James Mutua",
    email: "james.mutua@email.com",
    phone: "+254 767 890 123",
    branch: "Nairobi Central",
    loanBalance: 85000,
    savingsBalance: 15000,
    status: "active",
    joinDate: "2022-06-18",
  },
  {
    id: "MEM007",
    name: "Susan Wanjiku",
    email: "susan.wanjiku@email.com",
    phone: "+254 778 901 234",
    branch: "Thika Branch",
    loanBalance: 35000,
    savingsBalance: 22000,
    status: "inactive",
    joinDate: "2020-09-25",
  },
  {
    id: "MEM008",
    name: "David Otieno",
    email: "david.otieno@email.com",
    phone: "+254 789 012 345",
    branch: "Kisumu Branch",
    loanBalance: 0,
    savingsBalance: 48000,
    status: "active",
    joinDate: "2023-07-12",
  },
  {
    id: "MEM009",
    name: "Lucy Chebet",
    email: "lucy.chebet@email.com",
    phone: "+254 790 123 456",
    branch: "Eldoret Branch",
    loanBalance: 150000,
    savingsBalance: 30000,
    status: "active",
    joinDate: "2022-02-28",
  },
  {
    id: "MEM010",
    name: "Michael Kiprop",
    email: "michael.kiprop@email.com",
    phone: "+254 701 234 567",
    branch: "Nakuru Branch",
    loanBalance: 55000,
    savingsBalance: 18000,
    status: "pending",
    joinDate: "2024-02-01",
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

export type Loan = {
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

const loansData: Loan[] = [
  {
    id: "LN001",
    memberId: "MEM001",
    memberName: "Grace Mwangi",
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
    memberName: "John Ochieng",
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
    memberName: "Faith Njeri",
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
    memberName: "Peter Kamau",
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
    memberName: "Mary Akinyi",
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
    memberName: "James Mutua",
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
    memberName: "Susan Wanjiku",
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
    memberName: "David Otieno",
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

const loanColumns: ColumnDef<Loan>[] = [
  {
    accessorKey: "id",
    header: "Loan ID",
    cell: ({ row }) => <div className="font-medium">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "loanType",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue("loanType")
      return (
        <Badge variant="outline" className="font-normal capitalize">
          {type}
        </Badge>
      )
    },
  },
  {
    accessorKey: "principal",
    header: () => <div className="text-right">Principal</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("principal"))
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
    accessorKey: "remainingBalance",
    header: () => <div className="text-right">Remaining Balance</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("remainingBalance"))
      const formatted = new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "XOF",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amount)
      return <div className="text-right font-medium text-amber-600">{formatted}</div>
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
            status === "active"
              ? "default"
              : status === "completed"
              ? "secondary"
              : "outline"
          }
          className={
            status === "active"
              ? "bg-blue-500/10 text-blue-600 hover:bg-blue-500/20"
              : status === "completed"
              ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20"
              : "bg-red-500/10 text-red-600 hover:bg-red-500/20"
          }
        >
          {status}
        </Badge>
      )
    },
  },
]

function TransactionsTable({ memberId }: { memberId: string }) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})

  const filteredTransactions = transactionsData.filter(t => t.memberId === memberId)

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

function LoansTable({ memberId }: { memberId: string }) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})

  const filteredLoans = loansData.filter(l => l.memberId === memberId)

  const table = useReactTable({
    data: filteredLoans,
    columns: loanColumns,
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
                  colSpan={loanColumns.length}
                  className="h-24 text-center"
                >
                  No loans found.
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

export default function MemberDetailPage() {
  const params = useParams()
  const memberId = params.id as string

  const member = membersData.find(m => m.id === memberId)

  if (!member) {
    return (
      <div className="flex flex-1 flex-col gap-6 p-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/members">
            <Button variant="ghost" className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
        </div>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Member not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const memberInitials = member.name.split(" ").map(n => n[0]).join("")

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/members">
          <Button variant="ghost" className="gap-2">
            <ChevronLeft className="h-4 w-4" />
            Back
          </Button>
        </Link>
      </div>

      {/* Member Information Card */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                  {memberInitials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <CardTitle className="text-2xl">{member.name}</CardTitle>
                <CardDescription className="text-base">{member.id}</CardDescription>
              </div>
            </div>
            <Badge
              className={
                member.status === "active"
                  ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20"
                  : member.status === "pending"
                  ? "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"
                  : "bg-muted text-muted-foreground"
              }
            >
              {member.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Email</p>
              <p className="text-sm">{member.email}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Phone</p>
              <p className="text-sm">{member.phone}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Branch</p>
              <p className="text-sm">{member.branch}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Join Date</p>
              <p className="text-sm">{new Date(member.joinDate).toLocaleDateString()}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Loan Balance</p>
              <p className="text-lg font-semibold">
                {new Intl.NumberFormat("fr-FR", {
                  style: "currency",
                  currency: "XOF",
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                }).format(member.loanBalance)}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Savings Balance</p>
              <p className="text-lg font-semibold text-emerald-600">
                {new Intl.NumberFormat("fr-FR", {
                  style: "currency",
                  currency: "XOF",
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                }).format(member.savingsBalance)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions and Loans Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Account Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="transactions" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="loans">Loans</TabsTrigger>
            </TabsList>
            <TabsContent value="transactions" className="space-y-4">
              <TransactionsTable memberId={member.id} />
            </TabsContent>
            <TabsContent value="loans" className="space-y-4">
              <LoansTable memberId={member.id} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
