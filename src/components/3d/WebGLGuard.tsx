"use client";

import { useReducedMotion } from "motion/react";
import { Component, useMemo, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

type WebGLGuardProps = {
  children: ReactNode;
  fallback: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const emptySubscribe = () => () => {};

function detectWebGLSupport() {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function WebGLGuard({ children, fallback }: WebGLGuardProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const webglAvailable = useMemo(() => {
    if (!isClient) {
      return false;
    }
    return detectWebGLSupport();
  }, [isClient]);

  if (!isClient || reducedMotion || !webglAvailable) {
    return <>{fallback}</>;
  }

  return <WebGLErrorBoundary fallback={fallback}>{children}</WebGLErrorBoundary>;
}
