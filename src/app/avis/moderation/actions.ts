"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { loadReviewForModeration } from "@/lib/moderation"

export async function moderateReview(id: string, token: string, decision: "published" | "rejected") {
  if (decision !== "published" && decision !== "rejected") redirect("/avis/moderation")

  const found = await loadReviewForModeration(id, token)
  if (!found) redirect("/avis/moderation")

  await found.ref.update({ status: decision, moderatedAt: new Date() })
  revalidatePath("/")
  redirect(`/avis/moderation?id=${encodeURIComponent(id)}&token=${encodeURIComponent(token)}`)
}
