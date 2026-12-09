import { timingSafeEqual } from "node:crypto"
import { getAdminDb } from "@/lib/firebase-admin"
import { REVIEWS_COLLECTION } from "@/lib/reviews"

function sameToken(a: string, b: string) {
  const ba = Buffer.from(a)
  const bb = Buffer.from(b)
  return ba.length === bb.length && timingSafeEqual(ba, bb)
}

/** Charge l'avis seulement si le jeton reçu par mail correspond. */
export async function loadReviewForModeration(id: string, token: string) {
  if (!id || !token || !/^[A-Za-z0-9]{1,64}$/.test(id)) return null
  const ref = getAdminDb().collection(REVIEWS_COLLECTION).doc(id)
  const snap = await ref.get()
  const data = snap.data()
  if (!snap.exists || !data?.modToken || !sameToken(String(data.modToken), token)) return null
  return { ref, data }
}
