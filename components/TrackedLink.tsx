"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { track } from "@/lib/tracking";

type TrackedLinkProps = Omit<ComponentProps<typeof Link>, "href" | "children"> & {
  href: string;
  ctaLocation: string;
  children: ReactNode;
};

// Internal link that reports cta_click for every registration CTA.
export default function TrackedLink({
  href,
  ctaLocation,
  children,
  onClick,
  ...rest
}: TrackedLinkProps) {
  return (
    <Link
      href={href}
      onClick={(event) => {
        track("cta_click", {
          cta_location: ctaLocation,
          cta_label: typeof children === "string" ? children : "link",
        });
        onClick?.(event);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
