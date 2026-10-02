export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 bg-stone-800">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 text-white">
        <a href="#" className="font-bold">
          BACHELORPROSJEKT 2027
        </a>
        <ul className="flex gap-6">
          <li>
            <a href="#team" className="hover:underline">
              Om oss
            </a>
          </li>
          <li>
            <a href="#kontakt" className="hover:underline">
              Kontakt
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}