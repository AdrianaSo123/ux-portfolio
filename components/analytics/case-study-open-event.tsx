"use client";

import { useEffect } from "react";
import { trackCaseStudyOpen } from "../../tracking/analytics";

type Props = {
  slug: string;
};

export function CaseStudyOpenEvent({ slug }: Props) {
  useEffect(() => {
    trackCaseStudyOpen(window.location.pathname, slug);
  }, [slug]);

  return null;
}
