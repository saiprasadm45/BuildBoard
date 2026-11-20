"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { ShieldIcon } from "lucide-react";

export default function AdminNavLink() {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded || !isSignedIn) return null;

  const isAdmin = user.publicMetadata.isAdmin === true;
  if (!isAdmin) return null;

  return (
    <Link
      href="/admin"
      className="flex items-center gap-1.5 text-md px-1 py-1.5 rounded-lg font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all duration-200"
    >
      <ShieldIcon className="size-5" />
      <span>Admin</span>
    </Link>
  );
}