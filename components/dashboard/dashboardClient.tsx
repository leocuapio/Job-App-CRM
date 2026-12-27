"use client"

import type { Session } from "next-auth"
import Link from "next/link"
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded"
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined"
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined"
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined"

interface RecentApplication {
  id: string
  company: string
  position: string
  status: string
  dateApplied: Date
}

interface Params {
  session: Session
  totalApplications: number
  statusCounts: Record<string, number>
  recentApplications: RecentApplication[]
  resumeCount: number
}

const stages = [
  { label: "Want to Apply", tone: "bg-[#ede6dc] text-[#655846]", bar: "bg-[#a79780]" },
  { label: "Applied", tone: "bg-[#dce8e2] text-[#405f52]", bar: "bg-[#759682]" },
  { label: "Interview", tone: "bg-[#dfe5f1] text-[#465a78]", bar: "bg-[#7b90b2]" },
  { label: "Offer", tone: "bg-[#e7dfec] text-[#604c68]", bar: "bg-[#a187ad]" },
]

const cardClass = "rounded-lg border border-[#ded7cc] bg-white shadow-[0_12px_36px_rgba(34,31,31,0.045)]"

export default function DashboardClient({ session, totalApplications, statusCounts, recentApplications, resumeCount }: Params) {
  const interviewCount = statusCounts.Interview ?? 0

  return (
    <div className="flex flex-1 flex-col gap-5">
      <header className="flex flex-col gap-5 border-b border-[#ded7cc] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7b7166]">
            Job Application CRM
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-[#221f1f] sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-[#6d655c]">
            Your job search at a glance · {session.user?.email}
          </p>
        </div>
        <Link
          href="/dashboard/jobApplications"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#221f1f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#393431]"
        >
          View applications <ArrowForwardRoundedIcon fontSize="small" />
        </Link>
      </header>

      <main className="flex flex-col gap-5">
        <section aria-label="Overview" className="grid gap-3 sm:grid-cols-3">
          <article className={`${cardClass} flex items-center gap-4 p-5`}>
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#f1ece4] text-[#655846]">
              <BusinessCenterOutlinedIcon />
            </span>
            <div>
              <p className="text-sm text-[#6d655c]">Applications</p>
              <p className="mt-0.5 text-2xl font-semibold text-[#221f1f]">{totalApplications}</p>
            </div>
          </article>
          <article className={`${cardClass} flex items-center gap-4 p-5`}>
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#dfe5f1] text-[#465a78]">
              <GroupsOutlinedIcon />
            </span>
            <div>
              <p className="text-sm text-[#6d655c]">Interviews</p>
              <p className="mt-0.5 text-2xl font-semibold text-[#221f1f]">{interviewCount}</p>
            </div>
          </article>
          <article className={`${cardClass} flex items-center gap-4 p-5`}>
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#e7dfec] text-[#604c68]">
              <DescriptionOutlinedIcon />
            </span>
            <div>
              <p className="text-sm text-[#6d655c]">Resumes</p>
              <p className="mt-0.5 text-2xl font-semibold text-[#221f1f]">{resumeCount}</p>
            </div>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className={`${cardClass} p-5 sm:p-6`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-[#221f1f]">Pipeline</h2>
                <p className="mt-1 text-sm text-[#7b7166]">Applications by current status</p>
              </div>
              <Link href="/dashboard/jobApplications" aria-label="Open application pipeline" className="rounded-md p-1 text-[#7b7166] hover:bg-[#f6f3ee] hover:text-[#221f1f]">
                <ArrowForwardRoundedIcon fontSize="small" />
              </Link>
            </div>
            <div className="mt-5 space-y-4">
              {stages.map((stage) => {
                const count = statusCounts[stage.label] ?? 0
                const percentage = totalApplications ? (count / totalApplications) * 100 : 0
                return (
                  <div key={stage.label}>
                    <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${stage.tone}`}>{stage.label}</span>
                      <span className="font-semibold tabular-nums text-[#5f574f]">{count}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#f0ede8]">
                      <div className={`h-full rounded-full ${stage.bar}`} style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className={`${cardClass} overflow-hidden`}>
            <div className="flex items-center justify-between gap-3 px-5 py-5 sm:px-6">
              <div>
                <h2 className="text-lg font-semibold text-[#221f1f]">Recent applications</h2>
                <p className="mt-1 text-sm text-[#7b7166]">Your latest applied dates</p>
              </div>
              <Link href="/dashboard/jobApplications" className="text-sm font-semibold text-[#655846] hover:text-[#221f1f]">
                See all
              </Link>
            </div>
            {recentApplications.length ? (
              <ul className="divide-y divide-[#eee8df]">
                {recentApplications.map((application) => (
                  <li key={application.id} className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#221f1f]">{application.company}</p>
                      <p className="mt-0.5 truncate text-xs text-[#7b7166]">{application.position}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${stages.find((stage) => stage.label === application.status)?.tone ?? "bg-[#f0ede8] text-[#5f574f]"}`}>
                        {application.status}
                      </span>
                      <time className="text-xs text-[#8a8075]" dateTime={new Date(application.dateApplied).toISOString()}>
                        {new Date(application.dateApplied).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                      </time>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="border-t border-[#eee8df] px-6 py-8 text-center">
                <p className="text-sm font-medium text-[#5f574f]">No applications yet</p>
                <p className="mt-1 text-sm text-[#8a8075]">Add an application to start building your pipeline.</p>
                <Link href="/dashboard/jobApplications" className="mt-4 inline-flex text-sm font-semibold text-[#655846] hover:text-[#221f1f]">
                  Go to applications <ArrowForwardRoundedIcon className="ml-1" fontSize="small" />
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
