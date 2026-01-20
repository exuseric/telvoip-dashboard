"use client";

import {
  BanknoteIcon,
  ClipboardListIcon,
  GavelIcon,
  GiftIcon,
  HomeIcon,
  MessageSquareTextIcon,
  ScrollTextIcon,
} from "lucide-react";
import * as React from "react";

import { NavMain } from "@/components/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

const data = {
  navMain: [
    {
      title: "Home",
      url: "/home",
      icon: HomeIcon,
    },
    {
      title: "Company",
      url: "#",
      icon: ScrollTextIcon,
    },
    {
      title: "Perks",
      url: "#",
      icon: GiftIcon,
    },
    {
      title: "Legal",
      url: "#",
      icon: GavelIcon,
    },
    {
      title: "Payments",
      url: "/",
      icon: BanknoteIcon,
      isActive: true,
      items: [
        {
          title: "Settings",
          url: "#",
        },
        {
          title: "Clients",
          url: "#",
        },
      ],
    },
  ],
  footerNav: [
    { title: "Get Help", url: "#", icon: ClipboardListIcon },
    { title: "Chat with us", url: "#", icon: MessageSquareTextIcon },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M20 0C25.3043 4.00466e-07 30.3919 2.10669 34.1426 5.85742C34.8157 6.53058 35.4354 7.24719 36 8H20C16.8174 8 13.7651 9.26421 11.5146 11.5146C9.26421 13.7651 8 16.8174 8 20H20L36.9102 9.31934C38.1656 11.3074 39.0611 13.5027 39.5547 15.8027L32 20H40L39.9941 20.4971C39.8669 25.6213 37.776 30.5092 34.1426 34.1426C30.3919 37.8933 25.3043 40 20 40C14.6957 40 9.60815 37.8933 5.85742 34.1426C5.18426 33.4694 4.56459 32.7528 4 32H20C23.1826 32 26.2349 30.7358 28.4854 28.4854C30.5952 26.3755 31.8383 23.5608 31.9854 20.5947L32 20H20L3.08984 30.6787C1.83452 28.6906 0.941002 26.4951 0.447266 24.1953L8 20H0C8.00931e-07 14.6957 2.1067 9.60815 5.85742 5.85742C9.60815 2.1067 14.6957 -5.79361e-10 20 0Z"
                      className="fill-current"
                    ></path>
                  </svg>
                </div>
                <div className="flex flex-row justify-start text-left text-xl leading-tight">
                  <span className="font-medium">Start</span>
                  <span className="font-light">Global</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <NavMain items={data.footerNav} />
      </SidebarFooter>
    </Sidebar>
  );
}
