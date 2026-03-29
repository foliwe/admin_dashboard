"use client"

import * as React from "react"
import Link from "next/link"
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
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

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
  sex: "male" | "female"
  maritalStatus: "single" | "divorced" | "widowed"
  childrenBelow18: number
  memberType: "personal" | "business"
  businessName?: string
  businessAddress?: string
  businessPhone?: string
  taxNumber?: string
  managerPhone?: string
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
    accessorKey: "savingsBalance",
    header: () => <div className="text-right">Savings</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("savingsBalance"))
      const formatted = new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "XOF",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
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
            <DropdownMenuItem asChild>
              <Link href={`/dashboard/members/${member.id}`}>View details</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>Edit member</DropdownMenuItem>
            <DropdownMenuItem>View transactions</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

export default function MembersPage() {
  const [membersData, setMembersData] = React.useState<Member[]>(data)
  const [isAddMemberOpen, setIsAddMemberOpen] = React.useState(false)
  const [memberForm, setMemberForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    branch: "Nairobi Central",
    loanBalance: "0",
    savingsBalance: "0",
    status: "active" as Member["status"],
    sex: "male" as "male" | "female",
    maritalStatus: "single" as "single" | "divorced" | "widowed",
    childrenBelow18: "0",
    memberType: "personal" as "personal" | "business",
    businessName: "",
    businessAddress: "",
    businessPhone: "",
    taxNumber: "",
    managerPhone: "",
    nationalIdFile: null as File | null,
    photoIdFile: null as File | null,
  })

  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data: membersData,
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

  const handleAddMember = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextId = `MEM${String(membersData.length + 1).padStart(3, "0")}`
    const newMember: Member = {
      id: nextId,
      name: memberForm.name,
      email: memberForm.email,
      phone: memberForm.phone,
      branch: memberForm.branch,
      loanBalance: Number(memberForm.loanBalance) || 0,
      savingsBalance: Number(memberForm.savingsBalance) || 0,
      status: memberForm.status,
      joinDate: new Date().toISOString().slice(0, 10),
      sex: memberForm.sex,
      maritalStatus: memberForm.maritalStatus,
      childrenBelow18: Number(memberForm.childrenBelow18) || 0,
      memberType: memberForm.memberType,
      businessName: memberForm.memberType === "business" ? memberForm.businessName : undefined,
      businessAddress: memberForm.memberType === "business" ? memberForm.businessAddress : undefined,
      businessPhone: memberForm.memberType === "business" ? memberForm.businessPhone : undefined,
      taxNumber: memberForm.memberType === "business" ? memberForm.taxNumber : undefined,
      managerPhone: memberForm.memberType === "business" ? memberForm.managerPhone : undefined,
    }

    setMembersData((prev) => [newMember, ...prev])
    setIsAddMemberOpen(false)
    setMemberForm({
      name: "",
      email: "",
      phone: "",
      branch: "Nairobi Central",
      loanBalance: "0",
      savingsBalance: "0",
      status: "active",
      sex: "male",
      maritalStatus: "single",
      childrenBelow18: "0",
      memberType: "personal",
      businessName: "",
      businessAddress: "",
      businessPhone: "",
      taxNumber: "",
      managerPhone: "",
      nationalIdFile: null,
      photoIdFile: null,
    })
  }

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
            <Button className="gap-2" onClick={() => setIsAddMemberOpen(true)}>
              <UserPlus className="h-4 w-4" />
              Add Member
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
            <DialogContent className="sm:max-w-192">
              <form onSubmit={handleAddMember} className="space-y-4">
                <DialogHeader>
                  <DialogTitle>Add Member</DialogTitle>
                  <DialogDescription>
                    Register a new member and assign them to a branch.
                  </DialogDescription>
                </DialogHeader>

                <div className="max-h-96 space-y-4 overflow-y-auto pr-4">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="member-name">Full Name</Label>
                    <Input
                      id="member-name"
                      value={memberForm.name}
                      onChange={(event) =>
                        setMemberForm((prev) => ({ ...prev, name: event.target.value }))
                      }
                      placeholder="Jane Wanjiru"
                      required
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="member-email">Email</Label>
                      <Input
                        id="member-email"
                        type="email"
                        value={memberForm.email}
                        onChange={(event) =>
                          setMemberForm((prev) => ({ ...prev, email: event.target.value }))
                        }
                        placeholder="jane@email.com"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="member-phone">Phone</Label>
                      <Input
                        id="member-phone"
                        value={memberForm.phone}
                        onChange={(event) =>
                          setMemberForm((prev) => ({ ...prev, phone: event.target.value }))
                        }
                        placeholder="+254 700 000 000"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Sex</Label>
                      <Select
                        value={memberForm.sex}
                        onValueChange={(value: "male" | "female") =>
                          setMemberForm((prev) => ({ ...prev, sex: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Marital Status</Label>
                      <Select
                        value={memberForm.maritalStatus}
                        onValueChange={(value: "single" | "divorced" | "widowed") =>
                          setMemberForm((prev) => ({ ...prev, maritalStatus: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="single">Single</SelectItem>
                          <SelectItem value="divorced">Divorced</SelectItem>
                          <SelectItem value="widowed">Widowed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="member-children">Children Below 18</Label>
                      <Input
                        id="member-children"
                        type="number"
                        min={0}
                        value={memberForm.childrenBelow18}
                        onChange={(event) =>
                          setMemberForm((prev) => ({ ...prev, childrenBelow18: event.target.value }))
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Member Type</Label>
                      <Select
                        value={memberForm.memberType}
                        onValueChange={(value: "personal" | "business") =>
                          setMemberForm((prev) => ({ ...prev, memberType: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="personal">Personal</SelectItem>
                          <SelectItem value="business">Business</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {memberForm.memberType === "business" && (
                    <div className="space-y-3 border-t pt-3">
                      <p className="text-sm font-medium text-muted-foreground">Business Details</p>
                      <div className="space-y-2">
                        <Label htmlFor="business-name">Business Name</Label>
                        <Input
                          id="business-name"
                          value={memberForm.businessName}
                          onChange={(event) =>
                            setMemberForm((prev) => ({ ...prev, businessName: event.target.value }))
                          }
                          placeholder="Acme Trading"
                          required={memberForm.memberType === "business"}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="business-address">Business Address</Label>
                        <Input
                          id="business-address"
                          value={memberForm.businessAddress}
                          onChange={(event) =>
                            setMemberForm((prev) => ({ ...prev, businessAddress: event.target.value }))
                          }
                          placeholder="Kimathi Street, Nairobi"
                          required={memberForm.memberType === "business"}
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="business-phone">Business Phone</Label>
                          <Input
                            id="business-phone"
                            value={memberForm.businessPhone}
                            onChange={(event) =>
                              setMemberForm((prev) => ({ ...prev, businessPhone: event.target.value }))
                            }
                            placeholder="+254 700 000 000"
                            required={memberForm.memberType === "business"}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="tax-number">Tax Number</Label>
                          <Input
                            id="tax-number"
                            value={memberForm.taxNumber}
                            onChange={(event) =>
                              setMemberForm((prev) => ({ ...prev, taxNumber: event.target.value }))
                            }
                            placeholder="PIN-XXXX-XXXXXX-XXX"
                            required={memberForm.memberType === "business"}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="manager-phone">Manager Phone</Label>
                        <Input
                          id="manager-phone"
                          value={memberForm.managerPhone}
                          onChange={(event) =>
                            setMemberForm((prev) => ({ ...prev, managerPhone: event.target.value }))
                          }
                          placeholder="+254 700 000 000"
                          required={memberForm.memberType === "business"}
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 border-t pt-3">
                    <p className="text-sm font-medium text-muted-foreground">Documents</p>
                    <div className="space-y-2">
                      <Label htmlFor="member-national-id">National ID</Label>
                      <Input
                        id="member-national-id"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(event) =>
                          setMemberForm((prev) => ({
                            ...prev,
                            nationalIdFile: event.target.files?.[0] || null,
                          }))
                        }
                        required
                      />
                      <p className="text-xs text-muted-foreground">Upload PDF or image file</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="member-photo-id">Photo ID</Label>
                      <Input
                        id="member-photo-id"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(event) =>
                          setMemberForm((prev) => ({
                            ...prev,
                            photoIdFile: event.target.files?.[0] || null,
                          }))
                        }
                        required
                      />
                      <p className="text-xs text-muted-foreground">Upload PDF or image file</p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 border-t pt-3">
                    <div className="space-y-2">
                      <Label>Branch</Label>
                      <Select
                        value={memberForm.branch}
                        onValueChange={(value) =>
                          setMemberForm((prev) => ({ ...prev, branch: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select branch" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Nairobi Central">Nairobi Central</SelectItem>
                          <SelectItem value="Kisumu Branch">Kisumu Branch</SelectItem>
                          <SelectItem value="Mombasa Branch">Mombasa Branch</SelectItem>
                          <SelectItem value="Nakuru Branch">Nakuru Branch</SelectItem>
                          <SelectItem value="Eldoret Branch">Eldoret Branch</SelectItem>
                          <SelectItem value="Thika Branch">Thika Branch</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select
                        value={memberForm.status}
                        onValueChange={(value: Member["status"]) =>
                          setMemberForm((prev) => ({ ...prev, status: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="member-loan">Opening Loan Balance (XOF)</Label>
                      <Input
                        id="member-loan"
                        type="number"
                        min={0}
                        step={1000}
                        value={memberForm.loanBalance}
                        onChange={(event) =>
                          setMemberForm((prev) => ({ ...prev, loanBalance: event.target.value }))
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="member-savings">Opening Savings (XOF)</Label>
                      <Input
                        id="member-savings"
                        type="number"
                        min={0}
                        step={1000}
                        value={memberForm.savingsBalance}
                        onChange={(event) =>
                          setMemberForm((prev) => ({ ...prev, savingsBalance: event.target.value }))
                        }
                        required
                      />
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsAddMemberOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Create Member</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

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
