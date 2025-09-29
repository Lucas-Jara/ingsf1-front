import z from "zod";

export const memberSchema = z.object({
    id: z.string().optional(),
    name: z.string().min(1, "Nombre es requerido"),
    dni: z.string().min(1, "DNI es requerido"),
    address: z.string().min(1, "Dirección es requerida"),
    phone: z.string().min(1, "Teléfono es requerido"),
    birthDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Ingrese una fecha válida",
    }),
    photoUrl: z.string().url("URL de foto inválida"),
})