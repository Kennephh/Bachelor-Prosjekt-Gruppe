export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 bg-stone-900">
      <nav className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 py-4 text-center text-white sm:flex-row sm:justify-between sm:text-left">
        
        <a href="#" className="text-xl font-bold">
          BACHELORPROSJEKT 2027
        </a>

        <ul className="flex flex-wrap justify-center gap-2 sm:gap-3">
          <li>
            <a
              href="#team"
              className="rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 hover:bg-teal-700 sm:px-4"
            >
              OM OSS
            </a>
          </li>

          <li>
            <a 
            href="#business"
            className="rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 hover:bg-teal-700 sm:px-4"
            >
              BEDRIFTER
            </a>
          </li>

          <li>
            <a
              href="#studyoverview"
              className="rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 hover:bg-teal-700 sm:px-4"
            >
              STUDIELØP
            </a>
          </li>

          <li>
            <a
              href="#kontakt"
              className="rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 hover:bg-teal-700 sm:px-4"
            >
              KONTAKT
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}