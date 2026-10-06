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
        name: "BRADEN MCKENZIE",
        bio: "Fra: North Carolina, USA. \nBraden er drevet av nysgjerrighet og et ønske om å forstå hvordan digitale løsninger er bygget. Han kombinerer teknisk interesse for web og data med kreativ bakgrunn fra medier og kommunikasjon, og har et blikk for både funksjon og opplevelse. Ved siden av studiene utvikler han en egen nettside, og han setter seg raskt inn i nye verktøy og teknologier. Han ønsker å bidra der han kan bygge gode brukeropplevelser og løsninger. \n\nPå fritiden trives han med styrketrening, Photoshop, Premiere Pro og er en stor filmentusiast og tech-nerd.",
        image: "/images/braden.jpg",
        skills: ["React", "JavaScript", "TypeScript", "Tailwind", ".NET/C#", "Swift", "HTML", "CSS", "Python"],
        linkedin: "https://www.linkedin.com/in/erikbradenmckenzie/",
        github: ""
    },
    {
        id: 'michelle',
        name: "MICHELLE NGUYEN",
        bio: "Fra: Lillehammer, Norge. \nMichelle brenner for å lage brukervennlige løsninger som både fungerer godt og ser bra ut. Hun er kreativ, ekstremt nøye og gir seg ikke (!) før detaljene sitter. Hun liker å forstå hele løsningen, fra det brukeren ser til det som skjer bak. Ved siden av studiene er hun veileder i emnet Kreativt webprosjekt, hvor hun hjelper og veileder førsteårsstudenter. Hun har mange års erfaring med veiledning og kundekontakt, noe som har gjort henne til en trygg og omsorgsfull teamspiller med et sterkt fokus på brukerens behov. \n\nPå fritiden er hun glad i natur, yoga og interiør, og er et ordensmenneske som elsker å organisere ting.",
        image: "/images/michelle.jpg",
        skills: ["React", "TypeScript", "JavaScript", ".NET/C#", "Tailwind", "Swift", "Python", "C (Linux)", "HTML", "CSS", "React Native", "Figma"],
        linkedin: "https://www.linkedin.com/in/michellengm?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
        github: ""
    },
    {
        id: 'frida',
        name: "FRIDA OLSTAD",
        bio: "Fra: Gjerdrum, Norge. \nFrida er opptatt av at teknologi skal hjelpe mennesker og ikke være et hinder. Hun vil at brukeren alltid skal sitte igjen med en god opplevelse. Samtidig synes hun det er spennende at det finnes så mange ulike måter å løse det samme problemet på og hun liker å forstå hvordan løsninger fungerer og henger sammen. Ved siden av studiene har hun utviklet en timeregistreringsapp i Kotlin for en konsulent, som er i bruk i dag. Gjennom varierte jobber og verv har hun fått erfaring med å ta ansvar og samarbeide med mennesker i alle aldre. \n\nPå fritiden liker hun å reise og gå turer, og hun har en stor interesse for fotball, både som spiller og supporter.",
        image: "/images/Frida.png",
        skills: ["Kotlin", "Swift", "React", "TypeScript", "JavaScript", ".NET/C#", "Java", "Python", "HTML", "CSS", "React Native", "Tailwind"],
        linkedin: "https://www.linkedin.com/in/frida-olstad-125429383?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
        github: "https://github.com/fridaolstad"
    },
    {
        id: 'kenneth',
        name: "KENNETH FOSSHEIM",
        bio: "Fra: Drammen, Norge. \nKenneth er en nysgjerrig og løsningsorientert person som liker å forstå hvordan ting fungerer og sette seg inn i nye problemstillinger. Han motiveres av godt samarbeid, smarte løsninger og muligheten til å skape resultater sammen med andre. Han er dedikert og grundig, og gir seg ikke før jobben er gjort ordentlig. Med et godt øye for detaljer er han også opptatt av kvalitet, struktur og lesbar kode. Mange år i arbeidslivet har gitt ham solid erfaring med samarbeid og gjort ham til en trygg og pålitelig lagspiller. \n\nPå fritiden finner du ofte Kenneth foran en pc-skjerm med enten kode eller oppsett av hjemmeserver. Ellers tinkerer han med gamle laptoper eller Raspberry Pi.",
        image: "/images/kenneth.jpeg",
        skills: ["Java", "React", "TypeScript", "Tailwind", ".NET/C#", "Swift", "React Native", "Python", "C (Linux)", "JavaScript"],
        linkedin: "https://www.linkedin.com/in/kenneth-fossheim-887952165/",
        github: "https://github.com/Kennephh"
    },
]