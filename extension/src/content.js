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
    const isConfirmationPage = window.location.pathname.includes("/confirmation");
    if (isConfirmationPage) {
      console.log("Greenhouse confirmation page detected!");
      chrome.storage.local.get("pendingApplication", (result) => {
        const application = result.pendingApplication;
        console.log("Retrieved pending application:", application);
        if (!application?.company || !application?.position) {
          console.error("Missing company or position:", application);
          return;
        }
        chrome.runtime.sendMessage(
          {
            type: "CREATE_APPLICATION",
            application
          },
          (response) => {
            if (chrome.runtime.lastError) {
              console.error(
                chrome.runtime.lastError.message
              );
              return;
            }
            console.log("API response:", response);
            if (response?.success) {
              chrome.storage.local.remove(
                "pendingApplication",
                () => {
                  console.log(
                    "Pending application cleared!"
                  );
                }
              );
            }
          }
        );
      });
    } else {
      const job = extractGreenhouseJob();
      console.log("Detected job:", job);
      const applicationForm = document.querySelector(
        "form#application-form"
      );
      if (!applicationForm) {
        console.log("Application form not found.");
      } else {
        console.log("Application form found!");
        applicationForm.addEventListener("submit", () => {
          console.log("Application form submitted!");
          chrome.storage.local.set(
            { pendingApplication: job },
            () => {
              if (chrome.runtime.lastError) {
                console.error(
                  chrome.runtime.lastError.message
                );
                return;
              }
              console.log(
                "Pending application saved:",
                job
              );
            }
          );
        }, { once: true });
      }
    }
  }
})();
