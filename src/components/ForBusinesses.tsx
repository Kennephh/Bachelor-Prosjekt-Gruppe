
const keyPoints = [
    {title: "Omfang", text:"Januar - mai 2027, 3-4 dager i uka. Prosjektet tilsvarer 22,5 studiepoeng."},
    {title: "Arbeidsplass", text: "I utgangspunktet forventer Kristiania at samarbeidspartneren stiller med arbeidsplass 3-4 dager i uken, samt nødvendig maskin- og programvare."},
    {title: "Veiledning", text:"Dere stiller med en ekstern veileder som følger, bistår og gir råd. Kristiania stiller med intern veileder som følger gruppen og bistår med metoder og teori. "},
    {title: "Eierskap", text:"Dere eier sluttproduktet. Vi eier bachelorrapporten."},
    {title: "Kontrakt", text:"Kristiania sender ut en digital kontrakt som både dere og vi signerer."},
    {title: "Ansvar og betaling", text:"Vi mottar ikke betaling, og har ikke økonomisk, juridisk eller produktansvar."}
]

export default function ForBusinesses() {
    return (
        <section id="bedrifter" className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10">
            <h2 className="mb-3 text-3xl font-bold text-stone-900">For bedrifter</h2>
            <p className="mb-6 text-stone-600">
                Som avslutning på studiet løser vi en reell utfordring som dere har, eller 
                et digitalt verktøy dere savner.
            </p>

            <ul className="grid gap-4 md:grid-cols-2">
                {keyPoints.map((point) => (
                    <li key={point.title} className="rounded-2xl bg-stone-100 p-5">
                        <h3 className="mb-1 text-xl font-bold. text-stone-900">{point.title}</h3>
                        <p className="text-stone-600">{point.text}</p>
                    </li>
                ))}
            </ul>
            


            <p className="mt-6 text-stone-600">
                Les mer om bachelorprosjektet her: {''}
                <a className="hover:text-indigo-700 hover:underline" href="https://www.kristiania.no/bachelorprosjekt">
                kristiania.no/bachelorprosjekt
                </a>
            </p>
            
        </section>

    )
}