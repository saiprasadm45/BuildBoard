"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon, XIcon, HomeIcon, CompassIcon, PlusIcon, LogInIcon, BriefcaseIcon, ShieldIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser, Show } from "@clerk/nextjs";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

const { isLoaded, isSignedIn, user } = useUser();

const isAdmin =
  isLoaded &&
  isSignedIn &&
  user?.publicMetadata?.isAdmin === true;

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "inline-flex items-center justify-center size-8 rounded-lg",
          "text-muted-foreground hover:text-foreground hover:bg-muted",
          "transition-colors duration-200 cursor-pointer"
        )}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 top-14 z-40 bg-background/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setOpen(false)}
          />

          {/* Menu */}
          <nav className="fixed top-14 left-0 right-0 z-50 border-b border-border bg-background p-4 space-y-1 animate-fade-in-up shadow-lg">
            <MobileNavLink
              href="/"
              icon={HomeIcon}
              label="Home"
              onClick={() => setOpen(false)}
            />
            <MobileNavLink
              href="/explore"
              icon={CompassIcon}
              label="Explore"
              onClick={() => setOpen(false)}
            />
            <MobileNavLink
              href="/submit"
              icon={PlusIcon}
              label="Submit Project"
              onClick={() => setOpen(false)}
            />
            <MobileNavLink
              href="/workplace"
              icon={BriefcaseIcon}
              label="My Workplace"
              onClick={() => setOpen(false)}
            />
            {isAdmin && (
  <MobileNavLink
    href="/admin"
    icon={ShieldIcon}
    label="Admin Dashboard"
    onClick={() => setOpen(false)}
  />
)}
          {!isSignedIn && (
  <div className="pt-2 border-t border-border/60 mt-2">
    <MobileNavLink
      href="/sign-in"
      icon={LogInIcon}
      label="Sign In"
      onClick={() => setOpen(false)}
    />
  </div>
)}
          </nav>
        </>
      )}
    </div>
  );
}

function MobileNavLink({
  href,
  icon: Icon,
  label,
  onClick,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors duration-150"
    >
      <Icon className="size-4" />
      {label}
    </Link>
  );
}
