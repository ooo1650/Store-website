"use client";

/** Smooth page changes: the old page fades out quickly and the new one eases in (View Transitions, through React's
 *  <ViewTransition>; Next runs every navigation inside a transition). Keyed by path, so only moving to another page
 *  animates: changing a filter or the sort order on the same page updates in place. Header, footer and the bag stay
 *  still. Browsers without View Transitions just switch pages as before. Styles: app/styles/page-transitions.css. */
import { usePathname } from "next/navigation";
import { ViewTransition } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <ViewTransition key={path} enter="sf-page-in" exit="sf-page-out" update="none" default="none">
      {/* one box, so the whole page is a single snapshot instead of one per section */}
      <div className="sf-page">{children}</div>
    </ViewTransition>
  );
}
