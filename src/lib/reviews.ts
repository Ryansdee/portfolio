import { getAdminDb } from "@/lib/firebase-admin"

export type Review = {
  id: string
  name: string
  context: string
  service: string
  rating: number
  text: string
  createdAt: string
}

export const REVIEWS_COLLECTION = "reviews"

/** Avis validés, du plus récent au plus ancien. Ne casse jamais la page. */
export async function getPublishedReviews(limit = 12): Promise<Review[]> {
  try {
    const snap = await getAdminDb()
      .collection(REVIEWS_COLLECTION)
      .where("status", "==", "published")
      .get()

    // Tri en mémoire : évite de devoir créer un index composite Firestore.
    const reviews = snap.docs.map((doc) => {
      const d = doc.data()
      return {
        id: doc.id,
        name: String(d.name ?? ""),
        context: String(d.context ?? ""),
        service: String(d.service ?? ""),
        rating: Number(d.rating ?? 5),
        text: String(d.text ?? ""),
        createdAt: d.createdAt?.toDate?.().toISOString?.() ?? "",
      }
    })
    return reviews.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit)
  } catch (error) {
    console.error("Lecture des avis impossible :", error)
    return []
  }
}
