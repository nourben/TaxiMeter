// Fonctions du site désactivées sans supprimer leur code.
// Passer une valeur à true pour réactiver la fonction (voir l'issue GitHub « Fonctions désactivées »).

export const FEATURES = {
  // Bouton « Partager » du module Prix estimé (image + texte + lien, « Envoyer l'estimation » /
  // « Proposer la course »). Désactivé le 27/11/2026 : éviter que les groupes qui se partagent
  // des courses s'en servent. Les liens de partage déjà envoyés s'ouvrent toujours.
  shareButton: false,

  // Mesure d'audience Cloudflare Web Analytics (sans cookie, en plus de la mesure maison).
  // Passer à false pour la couper. Le jeton du site est dans js/services/cloudflare-analytics.js.
  cloudflareAnalytics: true,
};
