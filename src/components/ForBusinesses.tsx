import { GraduationCap, Building2, Compass, KeyRound, FilePenLine, CreditCard, ShieldLock, Handshake } from "lucide-react";

const keyPoints = [
  {
    title: "Omfang",
    icon: GraduationCap,
    text: "Januar - Mai 2027 \n3-4 dager i uka. \nProsjektet tilsvarer 22,5 studiepoeng.",
  },
  {
    title: "Arbeidsplass",
    icon: Building2,
    text: "I utgangspunktet forventer Kristiania at samarbeidspartneren stiller med arbeidsplass 3-4 dager i uken, samt nødvendig maskin- og programvare.",
  },
  {
    title: "Veiledning",
    icon: Compass,
    text: "Dere stiller med en ekstern veileder som følger, bistår og gir råd. Kristiania stiller med intern veileder som følger gruppen og bistår med metoder og teori. ",
  },
  {
    title: "Eierskap",
    icon: KeyRound,
    text: "Dere eier sluttproduktet og vi eier bachelorrapporten.",
  },
  {
    title: "Kontrakt",
    icon: FilePenLine,
    text: "Kristiania sender ut en digital kontrakt som både dere og vi signerer.",
  },
  {
    title: "Ansvar og betaling",
    icon: CreditCard,
    text: "Vi mottar ikke betaling, og har ikke økonomisk, juridisk eller produktansvar.",
  },
  {
    title: "Prosjektmål",
    icon: Handshake,
    text: "Vi utformer målene for prosjektet sammen med dere."
  },
  {
    title: "Unngå meldeplikt",
    icon: ShieldLock,
    text: "Prosjekter som involverer personopplysninger er meldepliktige til Sikt, men det anbefales å unngå innsamling av slike data for å unngå meldeplikten."
  },
];

export default function ForBusinesses() {
  return (
    <section
      id="business"
      className="rounded-3xl border bg-white p-6 sm:p-10"
    >
      <h2 className="mb-3 text-3xl font-bold text-teal-800">For bedrifter</h2>
      <p className="mb-6 text-lg text-stone-900">
        Som avslutning på studiet løser vi en reell utfordring som dere har,
        eller et digitalt verktøy dere savner.
      </p>

      <ul className="grid gap-4 md:grid-cols-2">
        {keyPoints.map(({ title, icon: Icon, text }) => (
          <li key={title} className="rounded-2xl bg-stone-200 text-lg p-5 border-teal-700">
            <h3 className="mb-1 flex items-center gap-3 text-xl text-teal-700">
              <Icon className="size-6 shrink-0" />
              {title}
            </h3>
            <p className="whitespace-pre-line text-stone-900">{text}</p>
          </li>
        ))}
      </ul>

      <p className="ml-2 mt-5 text-lg text-stone-900">For mer informasjon om bachelorprosjektet:</p>
      <a
        href="https://www.kristiania.no/bachelorprosjekt"
        target="_blank"
        rel="noopener noreferrer"
        className="ml-2 mt-2 inline-block rounded-full bg-stone-900 px-5 py-2 font-semibold text-white transition hover:bg-teal-700 hover:shadow-lg"
      >
        Kristiania bachelorprosjekt
      </a>
    </section>
  );
}
