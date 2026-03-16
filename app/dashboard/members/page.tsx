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
  Plus,
  Search,
  UserPlus,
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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
}

const data: Member[] = [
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

export const columns: ColumnDef<Member>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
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
    accessorKey: "name",
    header: "Member",
    cell: ({ row }) => {
      const name = row.getValue("name") as string
      const initials = name.split(" ").map(n => n[0]).join("")
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary/10 text-primary text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium">{name}</span>
            <span className="text-xs text-muted-foreground">{row.original.id}</span>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="-ml-4"
        >
          Email
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ row }) => <div>{row.getValue("phone")}</div>,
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
    accessorKey: "loanBalance",
    header: () => <div className="text-right">Loan Balance</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("loanBalance"))
      const formatted = new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
      }).format(amount)
      return <div className="text-right font-medium">{formatted}</div>
    },
  },
  {
    accessorKey: "savingsBalance",
    header: () => <div className="text-right">Savings</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("savingsBalance"))
      const formatted = new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
      }).format(amount)
      return <div className="text-right font-medium text-emerald-600">{formatted}</div>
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
              : status === "pending"
              ? "secondary"
              : "outline"
          }
          className={
            status === "active"
              ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20"
              : status === "pending"
              ? "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"
              : "bg-muted text-muted-foreground"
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
      const member = row.original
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
              onClick={() => navigator.clipboard.writeText(member.id)}
            >
              Copy member ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View details</DropdownMenuItem>
            <DropdownMenuItem>Edit member</DropdownMenuItem>
            <DropdownMenuItem>View transactions</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

export default function MembersPage() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data,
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
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Members</h1>
        <p className="text-muted-foreground">
          Manage your microfinance members and their accounts.
        </p>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">All Members</CardTitle>
              <CardDescription>
                A list of all registered members across all branches.
              </CardDescription>
            </div>
            <Button className="gap-2">
              <UserPlus className="h-4 w-4" />
              Add Member
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 py-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search members..."
                value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
                onChange={(event) =>
                  table.getColumn("name")?.setFilterValue(event.target.value)
                }
                className="pl-9"
              />
            </div>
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
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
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
                      No results.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between py-4">
            <div className="text-sm text-muted-foreground">
              {table.getFilteredSelectedRowModel().rows.length} of{" "}
              {table.getFilteredRowModel().rows.length} row(s) selected.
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
