// "use client";

// import { useTheme } from "./theme-provider";
// import { SunIcon, MoonIcon } from "lucide-react";
// import { useEffect, useState } from "react";
// import { cn } from "@/lib/utils";

// export function ThemeToggle() {
//   const { resolvedTheme, setTheme } = useTheme();
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   const toggleTheme = () => {
//     setTheme(resolvedTheme === "dark" ? "light" : "dark");
//   };

//   if (!mounted) {
//     return (
//       <button
//         type="button"
//         className={cn(
//           "inline-flex items-center justify-center size-8 rounded-lg",
//           "text-muted-foreground hover:text-foreground hover:bg-muted/70",
//           "transition-colors duration-200 cursor-pointer"
//         )}
//         aria-label="Toggle theme"
//       >
//         <span className="size-5" />
//       </button>
//     );
//   }

//   const isDark = resolvedTheme === "dark";

//   return (
//     <button
//       type="button"
//       onClick={toggleTheme}
//       className={cn(
//         "relative inline-flex items-center justify-center size-8 rounded-lg",
//         "text-muted-foreground hover:text-foreground hover:bg-muted/70",
//         "transition-colors duration-200 cursor-pointer",
//         "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
//       )}
//       aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
//       title={isDark ? "Switch to light mode" : "Switch to dark mode"}
//     >
//       {isDark ? (
//         <SunIcon className="size-[20px] text-amber-400 transition-transform duration-200 hover:rotate-45" />
//       ) : (
//         <MoonIcon className="size-[20px] text-muted-foreground transition-transform duration-200 hover:-rotate-12" />
//       )}
//     </button>
//   );
// }


"use client";

import { useTheme } from "./theme-provider";
import { useEffect, useState } from "react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="size-8 rounded-lg" />
    );
  }

  return (
    <AnimatedThemeToggler
      theme={resolvedTheme}
      onThemeChange={(theme) => setTheme(theme)}
      variant="circle"
      duration={500}
      className="size-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/70"
    />
  );
}
