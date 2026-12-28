"use client";

import type { CSSProperties } from "react";
import { Toaster as Sonner, type ToasterProps } from "sonner";
import { CircleAlert, CircleCheck, Info, Loader2, TriangleAlert } from "lucide-react";

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      className="toaster group"
      position="top-center"
      offset={76}
      duration={3500}
      icons={{
        success: <CircleCheck className="size-5 text-[var(--brand-magenta)]" />,
        error: <CircleAlert className="size-5 text-[var(--destructive)]" />,
        warning: <TriangleAlert className="size-5 text-[var(--brand-orange)]" />,
        info: <Info className="size-5 text-primary" />,
        loading: <Loader2 className="size-5 animate-spin text-muted-foreground" />,
      }}
      style={
        {
          "--normal-bg": "var(--card)",
          "--normal-text": "var(--card-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "14px",
        } as CSSProperties
      }
      {...props}
    />
  );
}
