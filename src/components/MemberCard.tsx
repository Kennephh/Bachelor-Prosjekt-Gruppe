import type { Member } from "../data/members";


type MemberCardProps = { 
    member: Member;
    onClick: () => void;
}

export default function MemberCard({member, onClick}: MemberCardProps) {


    return (
        <button 
        type="button" 
        onClick={onClick}
        className="flex w-full flex-col items-center gap-2 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-stone-300">
            <img
            src={member.image}
            alt=""
            className="size-24 rounded-full object-cover"/>
            <span className="text-lg font-semibold text-stone-900 ">
                {member.name}
            </span>
        </button>
    )

}