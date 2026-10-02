import { useRef, useState } from "react";
import MemberCard from "./components/MemberCard";
import { members, type Member } from "./data/members";
import ForBusinesses from "./components/ForBusinesses";
import BachelorGroup from "./components/BachelorGroup";
import MemberModal from "./components/MemberModal";
import Navbar from "./components/NavBar";
import StudyOverview from "./components/StudyOverview";

function App() {
  const [selected, setSelected] = useState<Member | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openModal(member: Member) {
    setSelected(member);
    dialogRef.current?.showModal();
  }

  return (
    <div className="min-h-svh bg-stone-800 text-stone-800">
      <Navbar/>
      <main className="mx-auto flex flex-col max-w-5xl gap-6 px-4 pb-12 sm:pt-10">
        {/* TODO: Legg til kort info om hva nettsiden er for noe
         * Hva er formålet med nettsiden?
         */}

        <BachelorGroup />

        <section id="team" className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10">
          <h2 className="mb-6 text-3xl font-bold text-stone-900">Møt teamet</h2>
          <p className="mb-6 text-lg text-stone-900">
            Klikk på kortene for å lese mer om oss
          </p>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {members.map((member) => (
              <li key={member.id}>
                <MemberCard member={member} onClick={() => openModal(member)} />
              </li>
            ))}
          </ul>
        </section>

        <ForBusinesses />
        <StudyOverview/>
        
        <section id="kontakt" className="rounded-3xl bg-white p-6 sm:p-10">
          <h2 className="mb-3 text-3xl font-bold text-stone-900">
            Ta kontakt
          </h2>
          <div className="space-y-4 text-stone-900">
            <p>
              Vi tar gjerne en uforpliktende prat for å fortelle mer om hva vi
              kan gjøre for dere!
            </p>
            <p>Kontaktperson: Kenneth Fossheim</p>
            <p>
              Send oss en e-post på {""}
              <a
                href="mailto:kehe015@student.kristiania.no"
                className="underline font-semibold"
              >
                kehe015@student.kristiania.no
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/50 py-6 text-center text-sm text-white">
        © 2026 Laget med React - Høyskolen Kristiania
      </footer>

      <MemberModal member={selected} ref={dialogRef} />
    </div>
  );
}

export default App;
