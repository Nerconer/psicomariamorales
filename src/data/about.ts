import { SITE } from '../consts';
import { PAGE_TITLES } from './page-titles';

export const ABOUT = {
  es: {
    metaTitle: 'Sobre mí, psicóloga general sanitaria',
    description:
      `Soy Maria Morales, psicóloga general sanitaria (COPC ${SITE.licenseNumber}). Trabajo desde la psicología integradora, online y en Barcelona, en castellano y en catalán.`,
    title: PAGE_TITLES.about.es,
    experience: `+${SITE.experienceYears} años acompañando a personas`,
    lead: `Psicóloga general sanitaria, colegiada en Barcelona (COPC ${SITE.licenseNumber}). Atiendo online y en Barcelona, en castellano y en catalán.`,
    alt: 'Maria Morales, psicóloga general sanitaria',
    whyTitle: 'Por qué me dedico a esto',
    why: 'Me dediqué a la psicología porque me genera mucha curiosidad la conducta humana y **cómo los aprendizajes condicionan la vida de las personas**. Poder hacer conscientes muchos de los procesos inconscientes de nuestra vida es la clave para tener una vida plena.',
    howTitle: 'Cómo trabajo',
    how: [
      'Trabajo desde la psicología integradora y **me adapto a cada persona**. Cada persona es diferente, le funcionan cosas diferentes y se siente cómoda con cosas diferentes. Me adapto a lo que creo que le puede encajar mejor por su personalidad y por lo que necesita y siempre de forma consensuada con el paciente, que no sienta que pierde el tiempo, siempre generando un espacio de comunicación con **objetivos claros**.',
    ],
    chips: [`Colegiada COPC ${SITE.licenseNumber}`, 'EMDR nivel I y II', 'Castellano y català'],
    trainingTitle: 'Formación',
    approachesTitle: 'Enfoques en los que me he formado',
    academicTitle: 'Formación académica',
    complementaryTitle: 'Formación complementaria',
    certificatesTitle: 'Certificados',
    degrees: [
      { title: 'Máster en Psicología General Sanitaria', place: 'UNIR', years: '2025-2026' },
      { title: 'Grado en Psicología', place: 'Universitat Oberta de Catalunya (UOC)', years: '2019-2025' },
      { title: 'Máster Oficial en Intervención Criminológica y Victimológica', place: 'Universidad Miguel Hernández, Elche', years: '2016-2017' },
      { title: 'Grado en Criminología', place: 'Universitat Autònoma de Barcelona', years: '2012-2016' },
    ],
    certificates: {
      emdr2: 'Certificado de Formación Básica en EMDR Nivel II, de Imaya Formación, acreditado por EMDR Europe',
      emdr1: 'Certificado de Formación Básica en EMDR Nivel I, de Imaya Formación, acreditado por EMDR Europe',
      perinatal1: 'Título del Programa Universitario Avanzado en Apego y Psicología Perinatal, de la UNIR',
      perinatal2: 'Módulos del Programa Universitario Avanzado en Apego y Psicología Perinatal, de la UNIR',
      ptsd: 'Certificado del curso El abordaje del estrés postraumático, de Imaya Formación',
      copc: `Carnet de colegiada del Col·legi Oficial de Psicologia de Catalunya, número ${SITE.licenseNumber}`,
    },
    approaches: [
      { title: 'Trauma y apego', text: 'EMDR, trauma relacional y complejo, teoría del apego y abordaje informado por el trauma.' },
      { title: 'Trabajo con partes y emociones', text: 'IFS (Sistemas Familiares Internos), Terapia Focalizada en las Emociones (EFT), Terapia de Esquemas y Terapia Centrada en la Compasión (CFT).' },
      { title: 'Cuerpo y regulación', text: 'Psicoterapia Sensoriomotriz, psicoterapias somáticas y trabajo con regulación emocional y del sistema nervioso.' },
      { title: 'Enfoques cognitivo-conductuales', text: 'Terapia Cognitivo-Conductual (TCC), Terapia Dialéctico-Conductual (DBT) y Terapias de Tercera Generación, especialmente ACT.' },
      { title: 'Enfoques relacionales', text: 'Terapia Sistémica, Terapia Humanista, Terapia Narrativa y Análisis Transaccional.' },
      { title: 'Otros recursos', text: 'Mindfulness y herramientas de regulación emocional.' },
    ],
  },
  ca: {
    metaTitle: 'Sobre mi, psicòloga general sanitària',
    description:
      `Soc Maria Morales, psicòloga general sanitària (COPC ${SITE.licenseNumber}). Treballo des de la psicologia integradora, en línia i a Barcelona, en català i en castellà.`,
    title: PAGE_TITLES.about.ca,
    experience: `+${SITE.experienceYears} anys acompanyant persones`,
    lead: `Psicòloga general sanitària, col·legiada a Barcelona (COPC ${SITE.licenseNumber}). Atenc en línia i a Barcelona, en català i en castellà.`,
    alt: 'Maria Morales, psicòloga general sanitària',
    whyTitle: 'Per què em dedico a això',
    why: "Em vaig dedicar a la psicologia perquè em desperta molta curiositat la conducta humana i **com els aprenentatges condicionen la vida de les persones**. Poder fer conscients molts dels processos inconscients de la nostra vida és la clau per tenir una vida plena.",
    howTitle: 'Com treballo',
    how: [
      "Treballo des de la psicologia integradora i **m'adapto a cada persona**. Cada persona és diferent, li funcionen coses diferents i se sent còmoda amb coses diferents. M'adapto al que crec que li pot encaixar millor per la seva personalitat i pel que necessita i sempre de manera consensuada amb el pacient, que no senti que perd el temps, sempre generant un espai de comunicació amb **objectius clars**.",
    ],
    chips: [`Col·legiada COPC ${SITE.licenseNumber}`, 'EMDR nivell I i II', 'Català i castellà'],
    trainingTitle: 'Formació',
    approachesTitle: "Enfocaments en què m'he format",
    academicTitle: 'Formació acadèmica',
    complementaryTitle: 'Formació complementària',
    certificatesTitle: 'Certificats',
    degrees: [
      { title: 'Màster en Psicologia General Sanitària', place: 'UNIR', years: '2025-2026' },
      { title: 'Grau en Psicologia', place: 'Universitat Oberta de Catalunya (UOC)', years: '2019-2025' },
      { title: 'Màster Oficial en Intervenció Criminològica i Victimològica', place: 'Universitat Miguel Hernández, Elx', years: '2016-2017' },
      { title: 'Grau en Criminologia', place: 'Universitat Autònoma de Barcelona', years: '2012-2016' },
    ],
    certificates: {
      emdr2: "Certificat de Formació Bàsica en EMDR Nivell II, d'Imaya Formación, acreditat per EMDR Europe",
      emdr1: "Certificat de Formació Bàsica en EMDR Nivell I, d'Imaya Formación, acreditat per EMDR Europe",
      perinatal1: 'Títol del Programa Universitari Avançat en Aferrament i Psicologia Perinatal, de la UNIR',
      perinatal2: 'Mòduls del Programa Universitari Avançat en Aferrament i Psicologia Perinatal, de la UNIR',
      ptsd: "Certificat del curs El abordaje del estrés postraumático, d'Imaya Formación",
      copc: `Carnet de col·legiada del Col·legi Oficial de Psicologia de Catalunya, número ${SITE.licenseNumber}`,
    },
    approaches: [
      { title: 'Trauma i aferrament', text: "EMDR, trauma relacional i complex, teoria de l'aferrament i abordatge informat pel trauma." },
      { title: 'Treball amb parts i emocions', text: "IFS (Sistemes Familiars Interns), Teràpia Focalitzada en les Emocions (EFT), Teràpia d'Esquemes i Teràpia Centrada en la Compassió (CFT)." },
      { title: 'Cos i regulació', text: 'Psicoteràpia Sensoriomotriu, psicoteràpies somàtiques i treball amb la regulació emocional i del sistema nerviós.' },
      { title: 'Enfocaments cognitivoconductuals', text: 'Teràpia Cognitivoconductual (TCC), Teràpia Dialecticoconductual (DBT) i Teràpies de Tercera Generació, especialment ACT.' },
      { title: 'Enfocaments relacionals', text: 'Teràpia Sistèmica, Teràpia Humanista, Teràpia Narrativa i Anàlisi Transaccional.' },
      { title: 'Altres recursos', text: 'Mindfulness i eines de regulació emocional.' },
    ],
  },
};

// Complementary training, from Maria's CV. Years are kept in the data but not
// shown, as Maria asked. Course names are kept as issued,
// so the Catalan page shows them in their original language too.
export const COMPLEMENTARY = [
  { title: 'EMDR Nivel 1 y 2', place: 'IMAYA Formación. Asociación Española EMDR', years: '2026' },
  { title: 'Formación en Psicotrauma Modelo Cert', place: 'Centro Cert', years: '2026' },
  { title: 'Introducción terapia sistémica', place: 'Centro Cert', years: '2026' },
  { title: 'Formación en Sistemas Familiares Internos (IFS)', place: 'Formarme', years: '2026' },
  { title: 'Entender y explorar el apego', place: 'IMAYA Formación. Anabel González', years: '2026' },
  { title: 'Evaluando la disociación', place: 'IMAYA Formación. Anabel González', years: '2026' },
  { title: 'Estrés postraumático y las distintas emociones', place: 'IMAYA Formación. Anabel González', years: '2026' },
  { title: 'El abordaje del estrés postraumático', place: 'IMAYA Formación. Anabel González', years: '2026' },
  { title: 'Programa Universitario Avanzado en Apego y Psicología Perinatal', place: 'UNIR', years: '2026' },
  { title: 'Análisis transaccional', place: 'Hylé', years: '2025' },
  { title: 'Terapia de Aceptación y Compromiso', place: 'Udemy', years: '2025' },
  { title: 'Curso de terapia de esquemas', place: 'Asociación Española de Psicología Sanitaria', years: '2025' },
  { title: 'Curso de prevención e intervención en la conducta suicida', place: 'Asociación Española de Psicología Sanitaria', years: '2025' },
  { title: 'Certificación de Terapia Grupal en Salud Mental como Herramienta Psicoeducativa', place: 'Ilabora Formación', years: '2024' },
];
