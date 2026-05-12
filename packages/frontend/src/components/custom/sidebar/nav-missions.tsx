import { CircleCheckBigIcon, CircleEllipsisIcon } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useSuspenseQuery } from "@tanstack/react-query";
import { API_URL } from "@/main";
import type { TMission } from "@photofleet/types";
import { fetchJson } from "@/lib/utils";

export function NavMissions() {
  const { data: missions } = useSuspenseQuery({
    queryKey: ["/missions"],
    queryFn: () => fetchJson<TMission[]>(`${API_URL}/missions`, "GET"),
  });

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Missions</SidebarGroupLabel>
      <SidebarMenu>
        {missions.map((item) => (
          <SidebarMenuItem key={item.id}>
            <SidebarMenuButton asChild>
              <a href={`/mission/${item.id}`}>
                {item.stoppedAt ? <CircleCheckBigIcon /> : <CircleEllipsisIcon />}
                <span>{item.name}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
