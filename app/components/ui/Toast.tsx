"use client";

import { Toaster as HotToaster } from "react-hot-toast";

export function Toaster() {
  return (
    <HotToaster
      position="bottom-center"
      toastOptions={{
        duration: 4000,
        style: {
          background: "var(--color-bg-secondary)",
          color: "var(--color-text)",
          border: "1px solid var(--color-border-glow)",
          borderRadius: "var(--radius-button)",
          boxShadow: "var(--shadow-glow)",
          fontFamily: "var(--font-body), system-ui, sans-serif",
        },
        success: {
          iconTheme: { primary: "var(--color-success)", secondary: "#000" },
        },
        error: {
          iconTheme: { primary: "var(--color-error)", secondary: "#fff" },
        },
      }}
    />
  );
}
