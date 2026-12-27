"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import Avatar from "@mui/material/Avatar"
import type { Session } from "next-auth"
import { useEffect } from "react"

const tabs = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Job Applications", href: "/dashboard/jobApplications" },
  { label: "Resumes", href: "/dashboard/resumes" },
  { label: "Settings", href: "/dashboard/settings"},
]

export default function DashboardTabs({ session }: { session: Session }) {
  const pathname = usePathname()

  useEffect(() => {
    const theme = localStorage.getItem("job-crm-theme")
    document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light"
  }, [])

  const userLabel = session.user?.name || session.user?.email || "Account"
  const initials = userLabel
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("")

  return (
    <nav
      aria-label="Dashboard navigation"
      className="border-b border-[#ded7cc]"
    >
      <div className="-mb-px flex items-center justify-between gap-4">
        <div className="flex min-w-0 gap-6 overflow-x-auto sm:gap-8">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href

            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={`shrink-0 border-b-2 pb-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-[#221f1f] text-[#221f1f]"
                    : "border-transparent text-[#6d655c] hover:border-[#cfc7bc] hover:text-[#393431]"
                }`}
              >
                {tab.label}
              </Link>
            )
          })}
        </div>
        <Link href="/dashboard/settings" aria-label={`Account settings for ${userLabel}`} title={userLabel} className="mb-2 shrink-0 rounded-full focus:outline-none focus:ring-2 focus:ring-[#9f9285] focus:ring-offset-2">
          <Avatar src={session.user?.image ?? undefined} alt={userLabel} sx={{ width: 36, height: 36, bgcolor: "#ded7cc", color: "#393431", fontSize: 14, fontWeight: 700 }}>
            {initials || "A"}
          </Avatar>
        </Link>
      </div>
    </nav>
  )
}
