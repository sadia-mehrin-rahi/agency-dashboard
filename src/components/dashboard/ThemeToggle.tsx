"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { useStore } from "@/store/useStore";

export default function ThemeToggle() {
  const dark = useStore((s) => s.dark);
  const toggleDark = useStore((s) => s.toggleDark);

  // keep the <html> class in sync with the saved setting
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      onClick={toggleDark}
      aria-label="Toggle dark mode"
      className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      <Moon size={18} className="dark:hidden" />
      <Sun size={18} className="hidden dark:block" />
    </button>
  );
}