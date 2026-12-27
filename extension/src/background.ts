const CRM_URL = "https://job-app-crm-bice.vercel.app";

type PendingApplication = {
    company?: string | null;
    position?: string | null;
    location?: string | null;
    jobUrl?: string | null;
};

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type !== "CREATE_APPLICATION") return;

    createApplication(message.application)
        .then((data) => sendResponse({ success: true, data }))
        .catch((error: Error) => sendResponse({ success: false, error: error.message }));

    return true;
});

async function getSessionToken() {
    const names = ["__Secure-authjs.session-token", "authjs.session-token"];

    for (const name of names) {
        const cookie = await chrome.cookies.get({ url: CRM_URL, name });
        if (cookie?.value) return cookie.value;
    }

    const cookies = await chrome.cookies.getAll({ url: CRM_URL });
    const chunks = cookies
        .filter((cookie) => cookie.name.startsWith("__Secure-authjs.session-token."))
        .sort((a, b) => a.name.localeCompare(b.name));

    if (chunks.length === 0) return null;
    return chunks.map((cookie) => cookie.value).join("");
}

async function createApplication(application: PendingApplication) {
    if (!application?.company || !application?.position) {
        throw new Error("Missing company or position");
    }

    const sessionToken = await getSessionToken();
    if (!sessionToken) {
        throw new Error("Sign in to the CRM in this browser, then try again.");
    }

    const res = await fetch(`${CRM_URL}/api/applications`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify({
            company: application.company,
            position: application.position,
            status: "Applied",
            location: application.location || "Not listed",
            jobUrl: application.jobUrl,
            dateApplied: new Date().toISOString(),
        }),
    });

    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.error || "Request failed");
    }

    return data;
}
