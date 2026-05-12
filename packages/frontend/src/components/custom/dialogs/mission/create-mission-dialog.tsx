import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchJson } from "@/lib/utils";
import { API_URL } from "@/main";
import type { TMission, TMissionInsert } from "@photofleet/types";
import { useMutation } from "@tanstack/react-query";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export function CreateMissionDialog() {
  const navigate = useNavigate();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [missionName, setMissionName] = useState("");

  const createMissionMutation = useMutation<TMission, Error, TMissionInsert>({
    mutationFn: (insertData) =>
      fetchJson<TMission>(`${API_URL}/missions/`, "POST", JSON.stringify(insertData)),
    onSuccess: (data) => {
      setMissionName("");
      setDialogOpen(false);
      toast.success("Mission created");
      navigate(`/mission/${data.id}`);
    },
    onError: () => {
      toast.error("Failed to create mission");
    },
  });

  const createMission = async () => {
    await createMissionMutation.mutateAsync({ name: missionName });
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={(o) => setDialogOpen(o)}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setDialogOpen(true)}
          className="bg-sidebar-primary text-sidebar-primary-foreground w-full shadow-none"
          size="sm"
        >
          <PlusIcon />
          Create Mission
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create Mission</DialogTitle>
          <DialogDescription>
            This will create a new Mission and start RTMP and MQTT services.
            <br />
            <br />
            You can stop the Mission at any time but it will automatically be stopped after 24h.
            <br />
            <br />
            All pilots will be disconnedted once the mission is stopped.
          </DialogDescription>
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
            disabled={missionName.length === 0 || createMissionMutation.isPending}
            onClick={createMission}
          >
            Create Mission
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
