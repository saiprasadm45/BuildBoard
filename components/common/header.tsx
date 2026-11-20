import Link from "next/link";
import AdminNavLink from "../admin/admin-nav-link";
import {
  CompassIcon,
  HomeIcon,
  BriefcaseIcon,
  MenuIcon,
  PlusIcon,
  XIcon,
} from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Suspense } from "react";
import { ThemeToggle } from "../theme-toggle";
import MobileNav from "./mobile-nav";
import Logo from "./logo";

// const HeaderLogo = () => {
//   return (
//     <Link href="/" className="flex items-center gap-1 shrink-0 group">
//       <Image
//         src="/logo2.png"
//         alt="BuildBoard"
//         width={220}
//         height={60}
//         priority
//         className="w-[110px] sm:w-[140px] md:w-[170px] lg:w-[200px] h-auto object-contain shrink-0 dark:brightness-110 dark:contrast-90"
//       />
//     </Link>
//   );
// };

const NavLink = ({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
}) => (
  <Link
    className="flex items-center gap-1.5 text-md px-3 py-1.5 rounded-lg font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all duration-200"
    href={href}
  >
    <Icon className="size-5" />
    <span>{label}</span>
  </Link>
);

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl supports-backdrop-filter:bg-background/60">
      <div className="wrapper">
        <div className="h-14 flex items-center justify-between">
          {/* Left: Logo */}
          <Logo />

          {/* Center: Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink href="/" icon={HomeIcon} label="Home" />
            <NavLink href="/explore" icon={CompassIcon} label="Explore" />
            <Suspense fallback={null}>
              <Show when="signed-in">
                <NavLink href="/workplace" icon={BriefcaseIcon} label="My Workplace" />
              </Show>
            </Suspense>
            <AdminNavLink />
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <Suspense
              fallback={
                <div className="flex items-center gap-2">
                  <div className="h-8 w-16 rounded-lg bg-muted animate-pulse" />
                </div>
              }
            >
              <Show when="signed-out">
                <div className="hidden sm:flex items-center gap-2">
                  <SignInButton>
                    <Button
                      variant="ghost"
                      size="lg"
                      className="cursor-pointer text-muted-foreground hover:text-foreground"
                    >
                      Sign in
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button
                      size="lg"
                      className="cursor-pointer"
                    >
                      Get Started
                    </Button>
                  </SignUpButton>
                </div>
              </Show>

              <Show when="signed-in">
                <Button
                  className="hidden sm:inline-flex cursor-pointer"
                  size="lg"
                  nativeButton={false}
                  render={<Link href="/submit"></Link>}
                >
                  <PlusIcon className="size-5" />
                  Submit
                </Button>
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "size-10 rounded-lg",
                    },
                  }}
                />
              </Show>
            </Suspense>


            {/* Mobile menu */}
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
