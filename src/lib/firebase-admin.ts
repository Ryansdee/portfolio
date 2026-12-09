import admin from "firebase-admin"

/**
 * Initialisation paresseuse : on ne lit la clé de service qu'au premier appel,
 * pour que le build ne plante pas si la variable n'est pas définie localement.
 */
export function getAdminDb() {
  if (!admin.apps.length) {
    const b64 = process.env.FIREBASE_SERVICE_ACCOUNT_B64
    if (!b64) throw new Error("FIREBASE_SERVICE_ACCOUNT_B64 manquant")
    const serviceAccount = JSON.parse(Buffer.from(b64, "base64").toString("utf8"))
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) })
  }
  return admin.firestore()
}
