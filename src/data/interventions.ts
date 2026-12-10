/**
 * Dernières interventions de dépannage affichées sur la page d'accueil.
 *
 * Pour en ajouter une : copie un bloc, mets-le EN HAUT de la liste, puis push.
 * Seules les 5 plus récentes sont affichées.
 *
 * Pas de nom, d'adresse ni de prix : juste ce qui a été fait.
 */

export type Intervention = {
  /** Format AAAA-MM-JJ */
  date: string
  /** Ce qui a été fait, en une phrase. */
  titre: string
  /** Type de client ou commune, sans nom ni info personnelle. */
  lieu: string
  /** "Sur place" ou "À distance" */
  mode: "Sur place" | "À distance"
}

export const interventions: Intervention[] = [
  {
    date: "2026-12-01",
    titre:
      "Deux PC portables HP et Acer : diagnostic, sauvegarde, mises à jour et licence Windows 10 Pro réactivée",
    lieu: "Particulier",
    mode: "Sur place",
  },
]
