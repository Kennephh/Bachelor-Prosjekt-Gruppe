
import { useRef, useState } from "react"
import MemberCard from "./components/MemberCard"
import { members, type Member } from "./data/members"
import ForBusinesses from "./components/ForBusinesses";

function App() {
  const [selected, setSelected] = useState<Member | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openModal (member: Member) {
    setSelected(member);
    dialogRef.current?.showModal();
  }

  return (
    
    <div className="min-h-svh bg-stone-50 text-stone-800">

      <header className="border-b border-stone-200 bg-white">
        <p className="mx-auto max-w-5xl px-4 font-bold text-stone-900">"Gruppenavn"</p>
      </header>

      <main className="mx-auto flex flex-col max-w-5xl gap-16 px-4 py-12">
        <section>
          <h1 className="mb-3 text-4xl font-bold text-stone-900">Mot oss!</h1>
          <p className="max-w-2xl text-lg text-stone-600">
            Vi er fire tredjeårsstudenter i frontend- & mobilutvikling ved Høyskolen Kristiania,
            og søker en bedrift til vårt bachelorprosjekt.
          </p>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold text-stone-900">Teamet</h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {members.map((member) => (
              <li key={member.id}>
                <MemberCard member={member} onClick={() => openModal(member)} />
              </li>
            ))}
            
          </ul>

        </section>

        <ForBusinesses />

        <section>
          <h2 className="mb-3 text-2xl font-bold text-stone-900">Ta kontakt</h2>
          <p className="text-stone-900">
            Send oss en e-post på {''}
            <a href="mailto:[kehe015@student.kristiania.no]" className="text-indigo-700 underline">
              [kehe015@student.kristiania.no]
            </a>
          </p>
        </section>

      </main>

      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-600">
        © 2026 [] · Høyskolen Kristiania
      </footer>

      <dialog ref={dialogRef} className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl p-6 backdrop-bg-black/50/">
        {selected && (
          <>
            <h2 className="text-2xl font-bold text-stone-900">{selected.name}</h2>
            <p className="mb-4 text-stone-600">{selected.bio}</p>

            <ul className="mb-4 flex flex-wrap gap-2">
              {selected.skills.map((skill) => (
                <li key={skill} className="rounded-full bg-stone-100 px-3 py-1 text-sm">
                  {skill}
                </li>
              ))}
            </ul>

            {selected.linkedin && <a href={selected.linkedin} className="mr-4 text-indigo-700 underline">LinkedId</a>}
            {selected.github && <a href={selected.github} className="text-indigo-700 underline">GitHub</a>}

            <form method="dialog" className="mt-6">
              <button className="rounded-full bg-stone-900 px-5 py-2 font-semibold text-white">Lukk</button>
            </form>
          </>
        )}
      </dialog>

    </div>


  )
}

export default App
