import members from "@/src/data/members.json"
import { MemberCard } from "./_components/MemberCard"

export default async function MembersPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center md:p-8">
      <h1 className="text-5xl mb-8">Lista de Miembros</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  )
}