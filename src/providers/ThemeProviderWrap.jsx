// app/providers.tsx
"use client";

import { ThemeProvider } from "next-themes";

export function ThemeProviderWrap({ children, ...props }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      {...props}
    >
      {children}
    </ThemeProvider>
  );
}
