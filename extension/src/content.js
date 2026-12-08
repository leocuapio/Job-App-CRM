"use strict";
(() => {
  // extension/src/platforms/greenhouse.ts
  function extractGreenhouseJob() {
    const jobTitleElement = document.querySelector("h1.section-header");
    const position = jobTitleElement?.textContent?.trim() ?? null;
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    const companySlug = pathParts[0] ?? "";
    const company = companySlug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    const locationElement = document.querySelector("div.job__location");
    const location = locationElement?.textContent?.trim() ?? null;
    return {
      company: company || null,
      position,
      jobUrl: window.location.href,
      platform: "Greenhouse",
      location
    };
  }

  // extension/src/content.ts
  console.log("Job CRM Tracker is running!");
  var hostName = window.location.hostname;
  if (hostName.includes("greenhouse.io")) {
    const job = extractGreenhouseJob();
    console.log("Detected job:", job);
  }
})();
