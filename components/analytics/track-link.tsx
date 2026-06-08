"use client";

import Link from "next/link";
import { MouseEvent } from "react";
import { trackContactClick, trackResumeDownload, trackViewWorkClick } from "../../tracking/analytics";

type TrackLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  testId?: string;
  eventType: "view_work_click" | "contact_click" | "resume_download";
  ctaLocation?: string;
  channelType?: "email" | "linkedin" | "contact_page";
  fileVersion?: string;
  ariaLabel?: string;
};

export function TrackLink({
  href,
  children,
  className,
  testId,
  eventType,
  ctaLocation,
  channelType,
  fileVersion,
  ariaLabel
}: TrackLinkProps) {
  function onClick(_: MouseEvent<HTMLAnchorElement>) {
    const pagePath = window.location.pathname;
    if (eventType === "view_work_click") {
      trackViewWorkClick(pagePath, ctaLocation ?? "unknown");
    }
    if (eventType === "contact_click" && channelType) {
      trackContactClick(pagePath, channelType);
    }
    if (eventType === "resume_download") {
      trackResumeDownload(pagePath, fileVersion ?? "v1");
    }
  }

  return (
    <Link href={href} className={className} onClick={onClick} data-testid={testId} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
