
import { useRef, useState } from "react"
import MemberCard from "./components/MemberCard"
import { members, type Member } from "./data/members"
import ForBusinesses from "./components/ForBusinesses";
import BachelorGroup from "./components/BachelorGroup";
import MemberModal from "./components/MemberModal";

function App() {
  const [selected, setSelected] = useState<Member | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openModal (member: Member) {
    setSelected(member);
    dialogRef.current?.showModal();
  }

  return (
    
    <div className="min-h-svh bg-stone-100 text-stone-800">

      <main className="mx-auto flex flex-col max-w-5xl gap-6 px-4 pb-12">

        {/* TODO: Legg til kort info om hva nettsiden er for noe
          * Hva er formålet med nettsiden?
        */}

        <BachelorGroup />

        <section className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10">
          <h2 className="mb-6 text-3xl font-bold text-stone-900">Teamet</h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {members.map((member) => (
              <li key={member.id}>
                <MemberCard member={member} onClick={() => openModal(member)} />
              </li>
            ))}
          </ul>
        </section>

        <ForBusinesses />

        <section className="rounded-3xl bg-indigo-100 p-6 sm:p-10">
          <h2 className="mb-3 text-3xl font-bold text-indigo-950">Ta kontakt</h2>
          <p className="text-indigo-950">
            Send oss en e-post på {''}
            <a href="mailto:kehe015@student.kristiania.no" className="underline">
              kehe015@student.kristiania.no
            </a>
          </p>
        </section>
      </main>

      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-600">
        © 2026 Laget med React · Høyskolen Kristiania
      </footer>

      <MemberModal member={selected} ref={dialogRef} />

    </div>


  )
}

export default App
