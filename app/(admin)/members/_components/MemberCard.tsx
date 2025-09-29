"use client "
import Link from "next/link";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Member } from "@/interfaces/member";

export function MemberCard({ member } : { member: Member }) {
    return (
        <Card className="max-w-sm w-full">
            <CardHeader>
                <CardTitle>{member.name}</CardTitle>
                <CardDescription>DNI: {member.dni}</CardDescription>
            </CardHeader>
            <CardContent>
                <img src={member.photoUrl} alt={member.name} className="w-full h-48 object-cover rounded-md mb-4" />
                <p><strong>Dirección:</strong> {member.address}</p>
                <p><strong>Teléfono:</strong> {member.phone}</p>
                <p><strong>Fecha de nacimiento:</strong> {new Date(member.birthDate).toLocaleDateString()}</p>
            </CardContent>
            <CardFooter>
                <Link href={`/members/${member.id}`}>
                    <CardAction className="w-full text-center">Ver Detalles</CardAction>
                </Link>
            </CardFooter>
        </Card>
    )
}