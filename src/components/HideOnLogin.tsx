"use client";

import { usePathname } from "next/navigation";

/** Leaves out its children on the staff login page, so no Rainbet branding sits near a password box. */
export function HideOnLogin({ children }: { children: React.ReactNode }) {
  return usePathname() === "/admin/login" ? null : children;
}
