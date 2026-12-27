
import type { DetectedJob } from "../types/job";

export function extractGreenhouseJob(): DetectedJob {
    const jobTitleElement = document.querySelector("h1.section-header");
    const position = jobTitleElement?.textContent?.trim() ?? null;

    const pathParts = window.location.pathname
        .split("/")
        .filter(Boolean);

    const companySlug = pathParts[0] ?? "";

    const company = companySlug
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    
    const locationElement = document.querySelector<HTMLDivElement>("div.job__location")
    const location = locationElement?.textContent?.trim() ?? null;

    return {
        company: company || null,
        position,
        jobUrl: window.location.href,
        platform: "Greenhouse",
        location,
    };
}
