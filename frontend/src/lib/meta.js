const SITE_NAME = 'Younes Ait Hajoub'

/** Met à jour le titre de l'onglet (SEO et historique du navigateur). */
export function pageTitle(title) {
  return title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — HCI designer`
}
