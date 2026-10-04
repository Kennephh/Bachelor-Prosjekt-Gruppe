export type Course = {
  name: string;
  description: string;
};

export type Semester = {
  number: number;
  courses: Course[];
};

export const semesters: Semester[] = [
  {
    number: 1,
    courses: [
      { name: "Introduksjon til programmering", description: "Grunnleggende programmering i JavaScript" },
      { name: "Databaser", description: "Relasjonsdatabaser og SQL i MySQL Workbench" },
      { name: "Digital teknologi", description: "Hvordan datamaskiner og nettverk fungerer, binærtall og maskinvare til operativsystemer og TCP/IP" },
      { name: "Kreativt webprosjekt", description: "HTML, CSS og CSS-animasjoner" },
    ],
  },
  {
    number: 2,
    courses: [
      { name: "Objektorientert programmering", description: "Java - arv, grensesnitt og polymorfi" },
      { name: "Informasjonssikkerhet", description: "Sikring av systemer og nettverk, trusselbildet, personvern og opphavsrett" },
      { name: "Etikk, samfunnsansvar og bærekraft", description: "Analyse av etiske dilemmaer og virksomheters samfunns- og miljøpåvirkning ved bruk av relevante teorier" },
    ],
  },
  {
    number: 3,
    courses: [
      { name: "Webutvikling", description: "Moderne frontend med React, Tailwind, .NET/C# og CRUD mot database" },
      { name: "Interaksjonsdesign", description: "Designprosess, prototyping i Figma, brukerbehov og universell utforming" },
      { name: "Android programmering", description: "Kotlin - native apper for Android med Jetpack Compose" },
    ],
  },
  {
    number: 4,
    courses: [
      { name: "Python programmering", description: "Python - dataanalyse med NumPy, Pandas og Matplotlib" },
      { name: "Programmering i C for Linux", description: "Systemnær C med datastrukturer, tråder og nettverk" },
      { name: "Algoritmer og datastrukturer", description: "Design, implementasjon og analyse av algoritmer i Java med fokus på effektivitet" },
      { name: "IT-prosjektledelse", description: "Metoder for å lede IT-prosjekter med planlegging, budsjettering og prosjektstyringsverktøy" },
    ],
  },
  {
    number: 5,
    courses: [
      { name: "iOS programmering", description: "Swift - native apper for Apple" },
      { name: "Kryssplattform", description: "Mobil apputvikling på tvers av plattformer" },
      { name: "Smidig prosjekt", description: "Scrum og samarbeid i utviklingsteam" },
    ],
  },
  {
    number: 6,
    courses: [
      { name: "Bachelorprosjekt", description: "Avslutte studiet med et prosjekt for en bedrift" },
      { name: "Undersøkelsesmetoder", description: "Metode og dataanalyse til bacheloroppgaven" },
    ],
  },
];