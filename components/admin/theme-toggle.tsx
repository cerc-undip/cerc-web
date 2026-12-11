"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { toggleThemeWithTransition } from "@/lib/theme-transition";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

export function SidebarThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  // State untuk menghindari hydration mismatch
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton>
          <span className="size-4" />
          <span className="opacity-0">Theme</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        onClick={() => toggleThemeWithTransition(resolvedTheme, setTheme)}
        tooltip="Toggle Theme"
      >
        {isDark ? <Moon /> : <Sun />}
        <span>{isDark ? "Dark Mode" : "Light Mode"}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}