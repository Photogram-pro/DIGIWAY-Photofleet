import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { ErrorBoundary, type ErrorBoundaryProps } from "react-error-boundary";

export function ReactQueryErrorBoundary({ children, ...errorBoundaryProps }: ErrorBoundaryProps) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary onReset={reset} {...errorBoundaryProps}>
          {children}
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
