import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { fetchJson } from "@/lib/utils";
import { API_URL } from "@/main";
import type { TMission } from "@photofleet/types";
import { useMutation } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

interface DeleteMissionDialogProps {
  mission: TMission;
}

export function DeleteMissionDialog({ mission }: DeleteMissionDialogProps) {
  const navigate = useNavigate();

  const deleteMissionMutation = useMutation({
    mutationFn: () => fetchJson(`${API_URL}/missions/${mission.id}`, "DELETE"),
    onSuccess: () => {
      toast.success(`Mission deleted`);
      navigate(`/`);
    },
    onError: () => {
      toast.error("Failed to delete mission");
    },
  });

  const deleteMission = async () => {
    await deleteMissionMutation.mutateAsync();
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="icon">
          <Trash2 />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete "{mission.name}"?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete this mission. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={deleteMission}>Delete Forever</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
