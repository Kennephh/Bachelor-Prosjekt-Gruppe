import { semesters } from "../data/courses";

export default function StudyOverview() {
  return (
    <section id="studyoverview" className="rounded-3xl bg-white p-6 sm:p-10">
      <h2 className="text-3xl font-bold text-stone-900 md:text-5xl">
        Fra studiet
      </h2>
      <p className="mt-4 text-lg text-stone-900">
        Emner vi har hatt på Bachelor i informasjonsteknologi, Frontend- og
        mobilutvikling ved Høyskolen Kristiania
      </p>

      <div className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {semesters.map((semester) => (
          <div
            key={semester.number}
            className="border-t-2 border-stone-900 pt-6"
          >
            <h3 className="text-2xl font-semibold text-stone-900">
              {semester.number}. semester
            </h3>

            <ul className="mt-4 space-y-5">
              {semester.courses.map((course) => (
                <li key={course.name}>
                  <p className="text-lg font-semibold text-teal-700">
                    {course.name}
                  </p>
                  <p className="mt-1 text-stone-900">{course.description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}