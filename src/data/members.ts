
export type Member = {
    id: string;
    name: string;
    bio: string;
    image: string;
    skills: string[];
    linkedin?: string;
    github?: string;
}

export const members: Member[] = [
    {
        id: 'braden',
        name: "Braden",
        bio: "Fra: North Carolina, USA. Braden er drevet av nysgjerrighet og et ønske om å forstå hvordan digitale løsninger er bygget. Han kombinerer teknisk interesse for web og data med kreativ bakgrunn fra medier og kommunikasjon, og har et blikk for både funksjon og opplevelse. Ved siden av studiene utvikler han en egen nettside, og han setter seg raskt inn i nye verktøy og teknologier. Han ønsker å bidra der han kan bygge gode brukeropplevelser og løsninger. På fritiden trives han med styrketrening, Photoshop, Premiere Pro og er en stor filmentusiast og tech-nerd.",
        image: "/images/braden.jpg",
        skills: ["Java", "React", "Typescript", ],
        linkedin: "",
        github: ""
    },
    {
        id: 'michelle',
        name: "Michelle",
        bio: "Fra: OL-byen - Lillehammer, Norway. Michelle brenner for å lage brukervennlige løsninger som både fungerer godt og ser bra ut. Hun er kreativ, ekstremt nøye og gir seg ikke (!) før detaljene sitter. Hun liker å forstå hele løsningen, fra det brukeren ser til det som skjer bak. Ved siden av studiene er hun veileder i emnet Kreativt webprosjekt, hvor hun hjelper førsteårsstudenter med HTML og CSS. Hun har mange års erfaring med veiledning og kundekontakt, noe som har gjort henne til en trygg og omsorgsfull teamspiller med et sterkt fokus på brukerens behov. På fritiden er hun glad i natur, yoga og interiør, og er et ordensmenneske som elsker å organisere ting.",
        image: "/images/michelle.jpg",
        skills: ["Java", "React", "Typescript", ],
        linkedin: "",
        github: ""
    },
    {
        id: 'frida',
        name: "Frida",
        bio: "",
        image: "",
        skills: ["Java", "React", "Typescript", ],
        linkedin: "",
        github: ""
    },
    {
        id: 'kenneth',
        name: "Kenneth",
        bio: "Jeg er veldig interessert i backend, men kan fullstack!",
        image: "/images/kenneth.jpeg",
        skills: ["Java", "React", "Typescript", ],
        linkedin: "https://www.linkedin.com/in/kenneth-fossheim-887952165/",
        github: "https://github.com/Kennephh"
    },

]