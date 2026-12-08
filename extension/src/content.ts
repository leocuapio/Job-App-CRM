import { extractGreenhouseJob } from "./platforms/greenhouse";

console.log("Job CRM Tracker is running!");

const hostName = window.location.hostname;

if (hostName.includes("greenhouse.io")) {
    const job = extractGreenhouseJob();

    console.log("Detected job:", job);

    const applicationForm = document.querySelector<HTMLFormElement>(
        "form#application-form"
    );

    if (applicationForm) {
        applicationForm.addEventListener("submit", () => {
            console.log("Application form submitted!");
            console.log("Application data:", job);
        });
    }
}