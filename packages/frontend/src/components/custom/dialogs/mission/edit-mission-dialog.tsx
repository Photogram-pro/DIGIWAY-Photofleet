import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchJson } from "@/lib/utils";
import { API_URL } from "@/main";
import type { TMission, TMissionUpdate } from "@photofleet/types";
import { useMutation } from "@tanstack/react-query";
import { PencilIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface EditMissionDialogProps {
  mission: TMission;
}

export function EditMissionDialog({ mission }: EditMissionDialogProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [missionName, setMissionName] = useState("");

  const editMissionMutation = useMutation<TMission, Error, TMissionUpdate>({
    mutationFn: (insertData) =>
      fetchJson<TMission>(`${API_URL}/missions/${mission.id}`, "PUT", JSON.stringify(insertData)),
    onSuccess: () => {
      setDialogOpen(false);
      toast.success("Mission Updated");
    },
  });

  if (editMissionMutation.isError) throw new Error("Failed to create mission");

  const editMission = async () => {
    await editMissionMutation.mutateAsync({ name: missionName });
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={(o) => setDialogOpen(o)}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setDialogOpen(true)}
          className="bg-sidebar-primary text-sidebar-primary-foreground shadow-none"
          size="icon"
        >
          <PencilIcon />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Mission</DialogTitle>
        </DialogHeader>
        <div className="grid gap-3">
          <Label htmlFor="nameInput">Name</Label>
          <Input
            id="nameInput"
            placeholder="New Mission"
            value={missionName}
            onChange={(e) => setMissionName(e.target.value)}
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
          </DialogClose>
          <Button
            disabled={missionName.length === 0 || editMissionMutation.isPending}
            onClick={editMission}
          >
            Edit Mission
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
