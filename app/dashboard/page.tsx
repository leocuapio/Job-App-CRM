import DashboardClient from "@/components/dashboard/dashboardClient"
import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user?.id) {
    return null
  }

  const [applicationStatuses, recentApplications, resumeCount] = await Promise.all([
    prisma.jobApplication.findMany({
      where: { userId: session.user.id },
      select: { status: true },
    }),
    prisma.jobApplication.findMany({
      where: { userId: session.user.id },
      orderBy: { dateApplied: "desc" },
      take: 5,
      select: { id: true, company: true, position: true, status: true, dateApplied: true },
    }),
    prisma.resume.count({ where: { userId: session.user.id } }),
  ])

  const statusCounts = applicationStatuses.reduce<Record<string, number>>((counts, application) => {
    counts[application.status] = (counts[application.status] ?? 0) + 1
    return counts
  }, {})

  return (
    <DashboardClient
      session={session}
      totalApplications={applicationStatuses.length}
      statusCounts={statusCounts}
      recentApplications={recentApplications}
      resumeCount={resumeCount}
    />
  )
}
