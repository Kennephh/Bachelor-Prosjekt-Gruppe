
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
        bio: "",
        image: "",
        skills: ["Java", "React", "Typescript", ],
        linkedin: "",
        github: ""
    },
    {
        id: 'michelle',
        name: "Michelle",
        bio: "",
        image: "",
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