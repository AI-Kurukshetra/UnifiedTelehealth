import { z } from "zod";

export const appointmentCreateSchema = z.object({
  patientId: z.string().uuid(),
  providerId: z.string().uuid(),
  scheduledAt: z.string().datetime(),
  durationMinutes: z.number().int().min(10).max(240).default(30),
  location: z.string().trim().max(255).optional(),
});

export const appointmentListSchema = z.object({
  status: z.string().trim().optional(),
});

export const appointmentUpdateSchema = z.object({
  scheduledAt: z.string().datetime().optional(),
  status: z.enum(["scheduled", "rescheduled", "completed", "cancelled"]).optional(),
});
