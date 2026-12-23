// Public practice data used at build time. Keep presentation and links in consts.ts.
export const CONTACT = {
  phone: '+34611193569',
  email: 'info@psicomariamorales.com',
} as const;

export const PRACTICE = {
  person: 'Maria Morales',
  fullName: 'Maria Morales Herrerías',
  role: 'Psicóloga General Sanitaria',
  roleCa: 'Psicòloga General Sanitària',
  brand: 'PsicoMariaMorales',
  tagline: 'Psicóloga sanitaria en Barcelona · Terapia presencial y online',
  licenseNumber: '35153',
  experienceYears: 7,
  copc: 'https://www.copc.cat/es/contacte/maria-morales-herrerias-179636',
  ...CONTACT,
  postalAddress: { street: 'Carrer de los Castillejos, 326', postalCode: '08025', locality: 'Barcelona' },
  district: 'Eixample',
  geo: { latitude: 41.40945, longitude: 2.17465 },
  maps: 'https://maps.app.goo.gl/9Kkk12zpmd7HVBC27',
  opens: '9:00',
  closes: '21:00',
  freeCallMinutes: 15,
  cancellationHours: 24,
  minimumAge: 12,
  linkedin: 'https://www.linkedin.com/in/maria-morales-herrer%C3%ADas-7213a0175/',
  instagram: 'https://www.instagram.com/psicomariamorales/',
  doctoraliaSlug: 'maria-morales-herrerias',
} as const;

export const PRICES = {
  firstSession: { amount: 35, minutes: 60 },
  online: { amount: 40, minutes: 60 },
  inPerson: { amount: 50, minutes: 60 },
  couple: { amount: 70, minutes: 90 },
} as const;

export const RATINGS = {
  doctoralia: { rating: 5, count: 3 },
  google: { rating: 0, count: 0 },
};
