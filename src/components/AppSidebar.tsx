import { Calendar, Home, Inbox, Search, Settings } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "#",
    icon: Home,
  },
  {
    title: "Inprogress",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Todo",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Completed",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="absolute rounded-xl border border-blue-400/30">
      <SidebarContent className="text-[#8384b2] bg-[linear-gradient(to_bottom,#020107,#221428,#131136,#110a29)] backdrop-blur-md rounded-xl shadow-inner">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[#8384b2] text-2xl mt-3 mb-4">
            TrackIt
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="flex gap-10 mt-4">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
