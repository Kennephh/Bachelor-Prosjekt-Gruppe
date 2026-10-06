import type { Ref } from "react";
import type { Member } from "../data/members";

type MemberModalProp = {
  member: Member | null;
  ref: Ref<HTMLDialogElement>;
};

export default function MemberModal({ member, ref }: MemberModalProp) {
  return (
    <dialog
      ref={ref}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl backdrop:bg-black/50"
    >
      {member && (
        <div className="p-5">
          <img
            src={member.image}
            alt="Photo"
            className="mb-5 h-72 w-full rounded-2xl object-cover object-[50%_15%]"
          />

          <h2 className="mb-2 text-3xl font-bold text-stone-900">
            {member.name}
          </h2>
          <p className="whitespace-pre-line mb-4 text-lg text-stone-900">
            {member.bio}
          </p>

          <ul className="mb-4 flex flex-wrap gap-2">
            {member.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-teal-800 px-3 py-1 text-sm text-white"
              >
                {skill}
              </li>
            ))}
          </ul>

          {member.linkedin && (
            <a
              href={member.linkedin}
              className="mr-4 font-bold text-xl text-stone-900 hover:underline"
            >
              LinkedIn
            </a>
          )}
          {member.github && (
            <a
              href={member.github}
              className="mr-4 font-bold text-xl text-stone-900 hover:underline"
            >
              GitHub
            </a>
          )}

          <form method="dialog" className="mt-6 text-sm">
            <button className="rounded-full bg-stone-900 px-5 py-2 font-semibold text-white cursor-pointer">
              Lukk
            </button>
          </form>
        </div>
      )}
    </dialog>
  );
}
