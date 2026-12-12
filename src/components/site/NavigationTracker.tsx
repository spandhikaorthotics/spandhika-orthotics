"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { markInSiteNavigation } from "@/lib/nav-history";

/** Marks the tab as having in-site history once the visitor changes page. Renders nothing. */
export default function NavigationTracker() {
  const pathname = usePathname();
  const first = useRef(pathname);

  useEffect(() => {
    if (pathname !== first.current) markInSiteNavigation();
  }, [pathname]);

  return null;
}
