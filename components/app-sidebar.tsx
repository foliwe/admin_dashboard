"use client"

import * as React from "react"
import {
  IconBuildingBank,
  IconChartBar,
  IconCreditCard,
  IconDashboard,
  IconHelp,
  IconMapPin,
  IconSettings,
  IconUsers,
  IconUserShield,
  IconCash,
  IconAlertTriangle,
  IconReportAnalytics,
  IconFileDescription,
} from "@tabler/icons-react"

import { NavMain } from '@/components/nav-main'
import { NavSecondary } from '@/components/nav-secondary'
import { NavUser } from '@/components/nav-user'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

const data = {
  user: {
    name: "Admin User",
    email: "admin@microfinance.com",
    avatar: "/avatars/admin.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: IconDashboard,
      isActive: true,
    },
    {
      title: "Members",
      url: "/dashboard/members",
      icon: IconUsers,
    },
    {
      title: "Branches",
      url: "/dashboard/branches",
      icon: IconMapPin,
    },
    {
      title: "Transactions",
      url: "/dashboard/transactions",
      icon: IconCreditCard,
    },
    {
      title: "Agents",
      url: "/dashboard/agents",
      icon: IconUserShield,
    },
    {
      title: "Loans",
      url: "/dashboard/loans",
      icon: IconCash,
    },
    {
      title: "Detail Reports",
      url: "/dashboard/detail-reports",
      icon: IconFileDescription,
    },
    {
      title: "Fraud Alerts",
      url: "/dashboard/fraud-alerts",
      icon: IconAlertTriangle,
    },
    {
      title: "Reports",
      url: "/dashboard/reports",
      icon: IconReportAnalytics,
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "Help Center",
      url: "#",
      icon: IconHelp,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <a href="/dashboard">
                <IconBuildingBank className="size-5!" />
                <span className="text-base font-semibold">MicroFinance</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
