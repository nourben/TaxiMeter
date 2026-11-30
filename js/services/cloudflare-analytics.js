// Mesure d'audience Cloudflare Web Analytics : sans cookie ni stockage, aucune donnée personnelle.
// Tableau de bord : dash.cloudflare.com > Analytics & Logs > Web Analytics.
// Interrupteur : FEATURES.cloudflareAnalytics (js/config/features.js).
// Respecte le refus « Ne plus être compté » de la page Confidentialité.
import { FEATURES } from '../config/features.js';
import { isOptedOut } from './visits.js';

/** Jeton du site donné par Cloudflare (public : il apparaît de toute façon dans la page). */
const CF_TOKEN = 'd603d3693c084c60a78b760e56f5eec7';

const LOCAL_HOSTS = ['localhost', '127.0.0.1', ''];

export function startCloudflareAnalytics() {
  if (!FEATURES.cloudflareAnalytics || !CF_TOKEN) return;
  if (LOCAL_HOSTS.includes(location.hostname) || isOptedOut()) return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.dataset.cfBeacon = JSON.stringify({ token: CF_TOKEN });
  document.head.appendChild(s);
}
