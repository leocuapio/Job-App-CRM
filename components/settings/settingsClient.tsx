
"use client";

import { useEffect, useState } from "react";
import Switch from "@mui/material/Switch";
import type { Session } from "next-auth";

const THEME_KEY = "theme";
const DEFAULT_VIEW_KEY = "defaultView";

type ViewType = "board" | "table";

type SettingsClientProps = {
  session: Session;
};

export default function SettingsClient({ session }: SettingsClientProps) {
  const [darkTheme, setDarkTheme] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;

    return localStorage.getItem(THEME_KEY) === "dark";
  });

  const [defaultView, setDefaultView] = useState<ViewType>(() => {
    if (typeof window === "undefined") return "table";

    const savedView = localStorage.getItem(DEFAULT_VIEW_KEY);

    return savedView === "board" || savedView === "table"
      ? savedView
      : "table";
  });

  // Synchronize theme with the document and localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = darkTheme ? "dark" : "light";
    localStorage.setItem(THEME_KEY, darkTheme ? "dark" : "light");
  }, [darkTheme]);

  // Update theme preference
  const updateTheme = (checked: boolean) => {
    setDarkTheme(checked);
  };

  // Update default application view
  const updateDefaultView = (view: ViewType) => {
    setDefaultView(view);
    localStorage.setItem(DEFAULT_VIEW_KEY, view);
  };

  return (
    <div className="flex flex-1 flex-col gap-5">
      <header className="border-b border-[#ded7cc] pb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7b7166]">
          Job Application CRM
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-[#221f1f] sm:text-4xl">
          Settings
        </h1>
        <p className="mt-2 text-sm text-[#6d655c]">
          Personalize your workspace.
        </p>
      </header>

      <main className="grid gap-5 lg:grid-cols-2">
        {/* Appearance */}
        <section className="rounded-lg border border-[#ded7cc] bg-white p-5 shadow-[0_12px_36px_rgba(34,31,31,0.045)] sm:p-6">
          <h2 className="text-lg font-semibold text-[#221f1f]">
            Appearance
          </h2>
          <p className="mt-1 text-sm text-[#7b7166]">
            Choose the look of your workspace.
          </p>

          <label className="mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-md border border-[#eee8df] bg-[#fbfaf7] px-4 py-3">
            <span>
              <span className="block text-sm font-semibold text-[#393431]">
                Dark theme
              </span>
              <span className="mt-0.5 block text-xs text-[#7b7166]">
                Use a darker background across the dashboard.
              </span>
            </span>

            <Switch
              checked={darkTheme}
              onChange={(event) => updateTheme(event.target.checked)}
              slotProps={{
                input: { "aria-label": "Dark theme" },
              }}
            />
          </label>
        </section>

        {/* Default Application View */}
        <section className="rounded-lg border border-[#ded7cc] bg-white p-5 shadow-[0_12px_36px_rgba(34,31,31,0.045)] sm:p-6">
          <h2 className="text-lg font-semibold text-[#221f1f]">
            Job applications
          </h2>
          <p className="mt-1 text-sm text-[#7b7166]">
            Choose the view to open by default.
          </p>

          <div
            className="mt-5 grid grid-cols-2 gap-3"
            role="group"
            aria-label="Default application view"
          >
            {(["table", "board"] as const).map((view) => (
              <button
                key={view}
                type="button"
                aria-pressed={defaultView === view}
                onClick={() => updateDefaultView(view)}
                className={`rounded-md border px-4 py-3 text-sm font-semibold capitalize transition focus:outline-none focus:ring-2 focus:ring-[#d7cec2] ${
                  defaultView === view
                    ? "border-[#8f8274] bg-[#f1ece4] text-[#393431]"
                    : "border-[#ded7cc] bg-white text-[#6d655c] hover:bg-[#fbfaf7]"
                }`}
              >
                {view}
              </button>
            ))}
          </div>
        </section>

        {/* Account */}
        <section className="rounded-lg border border-[#ded7cc] bg-white p-5 shadow-[0_12px_36px_rgba(34,31,31,0.045)] sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-[#221f1f]">
            Account
          </h2>
          <p className="mt-1 text-sm text-[#7b7166]">
            Signed-in account details.
          </p>

          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-[#8a8075]">
                Name
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#393431]">
                {session.user?.name || "Not provided"}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-[#8a8075]">
                Email
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#393431]">
                {session.user?.email || "Not provided"}
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  );
}
