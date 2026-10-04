import type { Member } from "../data/members";

type MemberCardProps = {
    member: Member;
    onClick: () => void;
}

export default function MemberCard({ member, onClick }: MemberCardProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="group flex w-full flex-col items-center gap-2 rounded-2xl border border-stone-200 bg-white p-5 shadow-md hover:shadow-lg hover:border-stone-400 cursor-pointer">
            <img
                src={member.image}
                alt="Portrait photos"
                className="size-30 rounded-full object-cover object-[50%_10%] ring-1 ring-stone-200 ring-offset-2" />
            <span className="text-lg font-semibold text-stone-900 transition-colors group-hover:text-teal-700">
                {member.name}
            </span>
        </button>
    )
}