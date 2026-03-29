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
  Phone,
  Search,
  Star,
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
import { Progress } from "@/components/ui/progress"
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
  sex: "male" | "female"
  maritalStatus: "single" | "divorced" | "widowed"
  childrenBelow18: number
}

const agents: Agent[] = [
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

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "XOF",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export const columns: ColumnDef<Agent>[] = [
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
    header: "Agent",
    cell: ({ row }) => {
      const name = row.getValue("name") as string
      const initials = name.split(" ").map(n => n[0]).join("")
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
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
    accessorKey: "phone",
    header: "Contact",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 text-sm">
          <Phone className="h-3 w-3 text-muted-foreground" />
          {row.getValue("phone")}
        </div>
        <span className="text-xs text-muted-foreground">{row.original.email}</span>
      </div>
    ),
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
    accessorKey: "membersServed",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="-ml-4"
        >
          Members
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => (
      <div className="text-center font-medium">{row.getValue("membersServed")}</div>
    ),
  },
  {
    accessorKey: "transactionsToday",
    header: "Today",
    cell: ({ row }) => (
      <div className="text-center">
        <Badge variant="secondary" className="font-mono">
          {row.getValue("transactionsToday")} txns
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: "monthlyAchieved",
    header: "Monthly Performance",
    cell: ({ row }) => {
      const achieved = row.original.monthlyAchieved
      const target = row.original.monthlyTarget
      const progress = Math.round((achieved / target) * 100)
      const isOverTarget = progress >= 100

      return (
        <div className="w-32 space-y-1">
          <div className="flex justify-between text-xs">
            <span className={isOverTarget ? "text-emerald-600 font-medium" : ""}>
              {progress}%
            </span>
            <span className="text-muted-foreground">{formatCurrency(target)}</span>
          </div>
          <Progress
            value={Math.min(progress, 100)}
            className={`h-1.5 ${isOverTarget ? "[&>div]:bg-emerald-500" : ""}`}
          />
        </div>
      )
    },
  },
  {
    accessorKey: "rating",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="-ml-4"
        >
          Rating
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const rating = row.getValue("rating") as number
      return (
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="font-medium">{rating.toFixed(1)}</span>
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
            status === "active"
              ? "bg-emerald-500/10 text-emerald-600"
              : status === "on_leave"
              ? "bg-amber-500/10 text-amber-600"
              : "bg-muted text-muted-foreground"
          }
        >
          {status === "on_leave" ? "On Leave" : status}
        </Badge>
      )
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const agent = row.original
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
              onClick={() => navigator.clipboard.writeText(agent.id)}
            >
              Copy agent ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={`/dashboard/agents/${agent.id}`}>View profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/dashboard/agents/${agent.id}/transactions`}>View transactions</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>Edit details</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Deactivate</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

export default function AgentsPage() {
  const [agentsData, setAgentsData] = React.useState<Agent[]>(agents)
  const [isAddAgentOpen, setIsAddAgentOpen] = React.useState(false)
  const [agentForm, setAgentForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    branch: "Nairobi Central",
    monthlyTarget: "0",
    status: "active" as Agent["status"],
    sex: "male" as "male" | "female",
    maritalStatus: "single" as "single" | "divorced" | "widowed",
    childrenBelow18: "0",
    nationalIdFile: null as File | null,
    photoIdFile: null as File | null,
  })

  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data: agentsData,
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

  const handleAddAgent = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextId = `AGT${String(agentsData.length + 1).padStart(3, "0")}`
    const monthlyTarget = Number(agentForm.monthlyTarget) || 0

    const newAgent: Agent = {
      id: nextId,
      name: agentForm.name,
      email: agentForm.email,
      phone: agentForm.phone,
      branch: agentForm.branch,
      membersServed: 0,
      transactionsToday: 0,
      monthlyTarget,
      monthlyAchieved: 0,
      rating: 0,
      status: agentForm.status,
      joinDate: new Date().toISOString().slice(0, 10),
      sex: agentForm.sex,
      maritalStatus: agentForm.maritalStatus,
      childrenBelow18: Number(agentForm.childrenBelow18) || 0,
    }

    setAgentsData((prev) => [newAgent, ...prev])
    setIsAddAgentOpen(false)
    setAgentForm({
      name: "",
      email: "",
      phone: "",
      branch: "Nairobi Central",
      monthlyTarget: "0",
      status: "active",
      sex: "male",
      maritalStatus: "single",
      childrenBelow18: "0",
      nationalIdFile: null,
      photoIdFile: null,
    })
  }

  const activeAgents = agentsData.filter(a => a.status === "active").length
  const totalMembersServed = agentsData.reduce((acc, a) => acc + a.membersServed, 0)
  const avgRating =
    agentsData.length > 0
      ? (agentsData.reduce((acc, a) => acc + a.rating, 0) / agentsData.length).toFixed(1)
      : "0.0"

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Agents</h1>
        <p className="text-muted-foreground">
          Manage field agents and monitor their performance.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Agents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{agentsData.length}</div>
            <p className="text-xs text-muted-foreground">{activeAgents} active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Members Served
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMembersServed.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">By all agents</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Transactions Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {agentsData.reduce((acc, a) => acc + a.transactionsToday, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Across all agents</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Rating
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              <span className="text-2xl font-bold">{avgRating}</span>
            </div>
            <p className="text-xs text-muted-foreground">Out of 5.0</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg">All Agents</CardTitle>
              <CardDescription>
                View and manage all registered field agents.
              </CardDescription>
            </div>
            <Button className="gap-2" onClick={() => setIsAddAgentOpen(true)}>
              <UserPlus className="h-4 w-4" />
              Add Agent
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Dialog open={isAddAgentOpen} onOpenChange={setIsAddAgentOpen}>
            <DialogContent className="sm:max-w-192">
              <form onSubmit={handleAddAgent} className="space-y-4">
                <DialogHeader>
                  <DialogTitle>Add Agent</DialogTitle>
                  <DialogDescription>
                    Create a new field agent profile and assign a branch.
                  </DialogDescription>
                </DialogHeader>

                <div className="max-h-96 space-y-4 overflow-y-auto pr-4">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="agent-name">Full Name</Label>
                    <Input
                      id="agent-name"
                      value={agentForm.name}
                      onChange={(event) =>
                        setAgentForm((prev) => ({ ...prev, name: event.target.value }))
                      }
                      placeholder="John Mwangi"
                      required
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="agent-email">Email</Label>
                      <Input
                        id="agent-email"
                        type="email"
                        value={agentForm.email}
                        onChange={(event) =>
                          setAgentForm((prev) => ({ ...prev, email: event.target.value }))
                        }
                        placeholder="agent@microfinance.co.ke"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="agent-phone">Phone</Label>
                      <Input
                        id="agent-phone"
                        value={agentForm.phone}
                        onChange={(event) =>
                          setAgentForm((prev) => ({ ...prev, phone: event.target.value }))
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
                        value={agentForm.sex}
                        onValueChange={(value: "male" | "female") =>
                          setAgentForm((prev) => ({ ...prev, sex: value }))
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
                        value={agentForm.maritalStatus}
                        onValueChange={(value: "single" | "divorced" | "widowed") =>
                          setAgentForm((prev) => ({ ...prev, maritalStatus: value }))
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

                  <div className="space-y-2">
                    <Label htmlFor="agent-children">Children Below 18</Label>
                    <Input
                      id="agent-children"
                      type="number"
                      min={0}
                      value={agentForm.childrenBelow18}
                      onChange={(event) =>
                        setAgentForm((prev) => ({ ...prev, childrenBelow18: event.target.value }))
                      }
                      required
                    />
                  </div>

                  <div className="space-y-3 border-t pt-3">
                    <p className="text-sm font-medium text-muted-foreground">Documents</p>
                    <div className="space-y-2">
                      <Label htmlFor="agent-national-id">National ID</Label>
                      <Input
                        id="agent-national-id"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(event) =>
                          setAgentForm((prev) => ({
                            ...prev,
                            nationalIdFile: event.target.files?.[0] || null,
                          }))
                        }
                        required
                      />
                      <p className="text-xs text-muted-foreground">Upload PDF or image file</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="agent-photo-id">Photo ID</Label>
                      <Input
                        id="agent-photo-id"
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(event) =>
                          setAgentForm((prev) => ({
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
                        value={agentForm.branch}
                        onValueChange={(value) =>
                          setAgentForm((prev) => ({ ...prev, branch: value }))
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
                        value={agentForm.status}
                        onValueChange={(value: Agent["status"]) =>
                          setAgentForm((prev) => ({ ...prev, status: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="on_leave">On Leave</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="agent-target">Monthly Target (XOF)</Label>
                    <Input
                      id="agent-target"
                      type="number"
                      min={0}
                      step={1000}
                      value={agentForm.monthlyTarget}
                      onChange={(event) =>
                        setAgentForm((prev) => ({ ...prev, monthlyTarget: event.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsAddAgentOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Create Agent</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <div className="flex items-center gap-4 py-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search agents..."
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
