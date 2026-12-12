"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { canGoBackInSite } from "@/lib/nav-history";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  /** Where to go if there is no previous page on this site (e.g. arrived from Google). */
  fallbackHref: string;
};

/**
 * A "Back" link that acts like the browser's back button: it returns to the
 * previous page on this site, at the same scroll position and with the same
 * selections. Falls back to `fallbackHref` when there is nothing to go back to.
 * Ctrl/Cmd/middle-click still open the fallback in a new tab as usual.
 */
export default function BackLink({ fallbackHref, onClick, ...rest }: Props) {
  const router = useRouter();
  return (
    <Link
      {...rest}
      href={fallbackHref}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (canGoBackInSite()) {
          e.preventDefault();
          router.back();
        }
      }}
    />
  );
}
