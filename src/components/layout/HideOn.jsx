"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";

/**
 * Renders nothing on the listed routes (and their sub-routes) — e.g. keeps store/owner details off /wholesale.
 * The pathname is only known at request time, so the check sits inside <Suspense>: the prerendered shell
 * leaves the slot empty and the content streams in for routes where it should show.
 */
export default function HideOn(props) {
  return (
    <Suspense fallback={null}>
      <HideOnInner {...props} />
    </Suspense>
  );
}

function HideOnInner({ paths, children }) {
  const pathname = usePathname() ?? "";
  const hidden = paths.some((p) => pathname === p || pathname.startsWith(p + "/"));
  return hidden ? null : children;
}
