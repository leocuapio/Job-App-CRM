import SettingsClient from "@/components/settings/settingsClient"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function SettingsPage() {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/")
  }

  return <SettingsClient session={session} />
}
