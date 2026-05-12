import { Badge } from "@/components/ui/badge";

interface DroneStateBadgeProps {
  variant: "active" | "inactive";
}

export function DroneStateBadge({ variant }: DroneStateBadgeProps) {
  const active = (
    <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
      <div className="w-2 h-2 bg-green-500 rounded-full mr-1" />
      Active
    </Badge>
  );

  const inactive = (
    <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
      <div className="w-2 h-2 bg-orange-500 rounded-full mr-1" />
      Inactive
    </Badge>
  );

  switch (variant) {
    case "active":
      return active;
    case "inactive":
      return inactive;
  }
}
