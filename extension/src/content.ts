
import { extractGreenhouseJob } from "./platforms/greenhouse";

interface JobApplication {
    company: string;
    jobUrl: string;
    location: string;
    platform: string;
    position: string;
}

console.log("Job CRM Tracker is running!");

const hostName = window.location.hostname;

if (hostName.includes("greenhouse.io")) {

    const isConfirmationPage =
        window.location.pathname.includes("/confirmation");

    // CONFIRMATION PAGE
    if (isConfirmationPage) {

        console.log("Greenhouse confirmation page detected!");

        chrome.storage.local.get("pendingApplication", (result) => {
            const application = result.pendingApplication as
                JobApplication | undefined;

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

        // JOB LISTING PAGE
        const job = extractGreenhouseJob();

        console.log("Detected job:", job);

        const applicationForm =
            document.querySelector<HTMLFormElement>(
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
