import { redirect } from "next/navigation";
import { MemberForm } from "../_components/MemberForm";
import members from "@/src/data/members.json";

export default async function MemberPage({ params }: { params: { id: string } }) {

    const { id } = await params;
    const member = members.find(m => m.id === id);

    if (!member && id !== 'new') {
        redirect('/members');
    }

    const title = id === 'new' ? 'Nuevo Miembro' : `Modificar Miembro: ${member?.name}`;

    return (
        <div className="container max-w-4xl mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">{title}</h1>
            <MemberForm member={member} />
        </div>
    )
}