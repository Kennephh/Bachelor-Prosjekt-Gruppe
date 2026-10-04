import { GraduationCap } from "lucide-react";

export default function BachelorGroup () {
    return (
        <section className="rounded-3xl bg-white p-6 text-teal-800 sm:p-10">
            <h1 className="mb-4 flex items-center gap-3 whitespace-nowrap text-2xl font-bold sm:text-4xl md:text-5xl">
                <GraduationCap className="size-12 shrink-0 text-teal-800 sm:text-12" />
                BACHELORPROSJEKT 2027
            </h1>
            <div className="flex max-w-2xl flex-col gap-3 text-lg text-stone-900">
                <p>
                Vi er fire studenter som går sisteåret på Informasjonsteknologi: Frontend- og Mobilutvikling
                ved Høyskolen Kristiania. I den forbindelse er vi på utkikk etter en bedrift som vi kan samarbeide med hvor vi kan bruke kompetansen vår til å utvikle en løsning som skaper verdi for dere!
            </p>
            <p>
                Vi har erfaringer og kunnskap om å bygge løsninger fra bunnen av, forbedre eller
                endre eksisterende løsninger. Dette kan være alt fra fullstack webløsninger til apper på både iOS eller Android.
            </p>
            </div>
        </section>
    )
}