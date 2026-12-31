import previewLocations from './data/locations.json';
import { PRACTICE, PRICES, RATINGS } from './data/practice';

export { PRICES };

// WhatsApp link with a pre-filled first message. The text is neutral on
// purpose: nothing about the reason for therapy, which would be health data.
export function whatsappUrl(text: string) {
  return `https://wa.me/${PRACTICE.phone.slice(1)}?text=${encodeURIComponent(text)}`;
}

export const FREE_CALL_WHATSAPP = whatsappUrl(
  `Hola Maria, me gustaría pedir la videollamada gratuita de ${PRACTICE.freeCallMinutes} minutos.`
);

// Same links with the first message in Catalan, for the Catalan pages.
export const WHATSAPP_BY_LOCALE = {
  es: whatsappUrl('Hola Maria, me gustaría pedir información.'),
  ca: whatsappUrl("Hola Maria, m'agradaria demanar informació."),
} as const;

export const PAYMENT = {
  es: 'Efectivo, transferencia o Bizum, al acabar la sesión.',
  ca: 'Efectiu, transferència o Bizum, en acabar la sessió.',
} as const;

export const FREE_CALL_BY_LOCALE = {
  es: FREE_CALL_WHATSAPP,
  ca: whatsappUrl(`Hola Maria, m'agradaria demanar la videotrucada gratuïta de ${PRACTICE.freeCallMinutes} minuts.`),
} as const;

const { phone, postalAddress, district, opens, closes } = PRACTICE;
const phoneLocal = phone.replace(/^\+34(\d{3})(\d{2})(\d{2})(\d{2})$/, '$1 $2 $3 $4');
const schedule = `De ${opens} a ${closes} h`;

type PracticeLocation = { maps: string; street: string; postalCode: string; locality: string; district: string };
const locations: PracticeLocation[] | null = previewLocations as PracticeLocation[] | null;
const formatAddress = (place: Omit<PracticeLocation, 'maps'>) =>
  [place.street, place.district, `${place.postalCode} ${place.locality}`].filter(Boolean).join(', ');

export const LOCATIONS = (locations ?? [{ ...postalAddress, district, maps: PRACTICE.maps }]).map(place => ({
  ...place,
  address: formatAddress(place),
}));
export const defaultLocation = locations === null;

export const SITE = {
  ...PRACTICE,
  name: `${PRACTICE.person} · Psicóloga`,
  doctoralia: `https://www.doctoralia.es/${PRACTICE.doctoraliaSlug}/psicologo/barcelona`,
  phone: phoneLocal === phone ? phone : `+34 ${phoneLocal}`,
  phoneLocal,
  phoneHref: `tel:${phone}`,
  whatsapp: WHATSAPP_BY_LOCALE.es,
  legalAddress: formatAddress({ ...postalAddress, district }),
  schedule,
  scheduleCa: schedule.replaceAll(':', '.'),
};

export const formatPrice = (amount: number) =>
  `${Number.isInteger(amount) ? amount : amount.toFixed(2).replace('.', ',')} €`;

// A shared label must not promise a single length if the three sessions differ.
const durations = [PRICES.firstSession.minutes, PRICES.online.minutes, PRICES.inPerson.minutes];
export const INDIVIDUAL_MINUTES = new Set(durations).size === 1
  ? String(durations[0])
  : `${Math.min(...durations)}–${Math.max(...durations)}`;

const amounts = Object.values(PRICES).map((p) => p.amount);
export const PRICE_RANGE = `${formatPrice(Math.min(...amounts))} - ${formatPrice(Math.max(...amounts))}`;

export const REVIEWS = {
  doctoralia: { ...RATINGS.doctoralia, slug: PRACTICE.doctoraliaSlug },
  google: { ...RATINGS.google, url: SITE.maps },
};
