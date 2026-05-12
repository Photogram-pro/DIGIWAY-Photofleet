import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/custom/sidebar/nav-main";
import { NavMissions } from "@/components/custom/sidebar/nav-missions";
import { NavUser } from "@/components/custom/sidebar/nav-user";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from "@/components/ui/sidebar";
import { TeamSwitcher } from "@/components/custom/sidebar/team-switcher";
import { CreateMissionCard } from "@/components/custom/sidebar/create-mission-card";
import { ReactQueryErrorBoundary } from "@/components/custom/errors/ReactQueryErrorBoundary";
import { Suspense } from "react";
import { SomethingWentWrong } from "@/components/custom/fallback/SomethingWentWrong";
import { CenteredSpinner } from "@/components/custom/loading/centered-spinner";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "History",
          url: "#",
        },
        {
          title: "Starred",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
    {
      title: "Models",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Genesis",
          url: "#",
        },
        {
          title: "Explorer",
          url: "#",
        },
        {
          title: "Quantum",
          url: "#",
        },
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Introduction",
          url: "#",
        },
        {
          title: "Get Started",
          url: "#",
        },
        {
          title: "Tutorials",
          url: "#",
        },
        {
          title: "Changelog",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Limits",
          url: "#",
        },
      ],
    },
  ],
  missions: [
    {
      name: "Verschüttetensuche Pfitsch - 12.11.2024",
      url: "/mission/1",
      icon: Frame,
    },
    {
      name: "SAR-Training - 15.11.2024",
      url: "/mission/2",
      icon: PieChart,
    },
    {
      name: "Rettungseinsatz - 20.11.2024",
      url: "/mission/3",
      icon: Map,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <ReactQueryErrorBoundary FallbackComponent={SomethingWentWrong}>
          <Suspense fallback={<CenteredSpinner />}>
            <NavMissions />
          </Suspense>
        </ReactQueryErrorBoundary>
      </SidebarContent>
      <SidebarFooter>
        <CreateMissionCard />
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
