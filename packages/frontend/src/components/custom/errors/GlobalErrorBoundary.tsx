import React, { Component, type ReactNode } from "react";
import { SomethingWentWrong } from "../fallback/SomethingWentWrong";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
  error?: Error;
};

export class GlobalErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    error: undefined,
  };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return <SomethingWentWrong error={this.state.error} />;
    }

    return this.props.children;
  }
}
