// The only host that is public, indexed and measured. Every other host (the
// workers.dev deployment, previews, localhost) is a test environment.
export const PRODUCTION_HOST = 'psicomariamorales.com';

export const ANALYTICS = {
  // Umami Cloud account on the EU region: statistics are hosted in the EU,
  // which is what the privacy policy states.
  umamiSrc: 'https://cloud.umami.is/script.js',
  umamiWebsiteId: 'a03ab628-fc28-4501-8127-93ccdc1f6dd6',
};
