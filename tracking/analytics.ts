export type BaseEvent = {
  event_name: string;
  page_path: string;
  timestamp: string;
  device_type: "mobile" | "tablet" | "desktop";
};

type EventPayload =
  | (BaseEvent & { event_name: "view_work_click"; cta_location: string })
  | (BaseEvent & { event_name: "case_study_open"; case_study_slug: string })
  | (BaseEvent & { event_name: "contact_click"; channel_type: "email" | "linkedin" | "contact_page" })
  | (BaseEvent & { event_name: "resume_download"; file_version: string });

function getDeviceType(): BaseEvent["device_type"] {
  if (typeof window === "undefined") {
    return "desktop";
  }
  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

function basePayload(pagePath: string): BaseEvent {
  return {
    event_name: "",
    page_path: pagePath,
    timestamp: new Date().toISOString(),
    device_type: getDeviceType()
  };
}

function emit(payload: EventPayload): void {
  if (typeof window !== "undefined") {
    const dataLayer = (window as typeof window & { dataLayer?: unknown[] }).dataLayer;
    const eventBuffer = window as typeof window & { __analyticsEvents?: EventPayload[] };
    if (!Array.isArray(eventBuffer.__analyticsEvents)) {
      eventBuffer.__analyticsEvents = [];
    }
    eventBuffer.__analyticsEvents.push(payload);
    if (Array.isArray(dataLayer)) {
      dataLayer.push(payload);
    }
  }
  console.info("analytics_event", payload);
}

export function trackViewWorkClick(pagePath: string, ctaLocation: string): void {
  emit({ ...basePayload(pagePath), event_name: "view_work_click", cta_location: ctaLocation });
}

export function trackCaseStudyOpen(pagePath: string, caseStudySlug: string): void {
  emit({ ...basePayload(pagePath), event_name: "case_study_open", case_study_slug: caseStudySlug });
}

export function trackContactClick(
  pagePath: string,
  channelType: "email" | "linkedin" | "contact_page"
): void {
  emit({ ...basePayload(pagePath), event_name: "contact_click", channel_type: channelType });
}

export function trackResumeDownload(pagePath: string, fileVersion: string): void {
  emit({ ...basePayload(pagePath), event_name: "resume_download", file_version: fileVersion });
}
