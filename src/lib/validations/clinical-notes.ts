import { z } from "zod";

export const clinicalNoteCreateSchema = z.object({
  patientId: z.string().uuid(),
  appointmentId: z.string().uuid().optional(),
  providerId: z.string().uuid().optional(),
  templateName: z.string().trim().max(120).optional(),
  content: z.string().trim().min(1),
});

export const clinicalNoteListSchema = z.object({
  patientId: z.string().uuid().optional(),
});

