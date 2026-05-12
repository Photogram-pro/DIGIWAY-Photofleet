import { Button } from "@/components/ui/button";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { useEffect, useRef } from "react";
import { type FallbackProps } from "react-error-boundary";
import { useLocation } from "react-router";

export function SomethingWentWrong({ error, resetErrorBoundary }: Partial<FallbackProps>) {
  const location = useLocation();
  const errorLocation = useRef(location.pathname);

  // reset errorboundary on path change
  useEffect(() => {
    if (location.pathname !== errorLocation.current && resetErrorBoundary) resetErrorBoundary();
  }, [location.pathname]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="mx-4 max-w-md rounded-lg border bg-card p-8 text-center shadow-lg">
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-destructive/10 p-3">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
        </div>

        <h2 className="mb-2 text-xl font-semibold text-card-foreground">Something Went Wrong</h2>

        <p className="mb-6 text-sm text-muted-foreground">
          {error ? error.message : "An unexpected error occurred."}
        </p>

        <Button
          onClick={() => {
            window.location.reload();
          }}
          className="w-full"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Reload Page
        </Button>
      </div>
    </div>
  );
}
