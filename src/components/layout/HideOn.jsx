"use client";

import { usePathname } from "next/navigation";

/** Renders nothing on the listed routes (and their sub-routes) — e.g. keeps store/owner details off /wholesale. */
export default function HideOn({ paths, children }) {
  const pathname = usePathname() ?? "";
  const hidden = paths.some((p) => pathname === p || pathname.startsWith(p + "/"));
  return hidden ? null : children;
}
