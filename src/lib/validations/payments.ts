import { z } from "zod";

export const paymentIntentSchema = z.object({
  amountCents: z.number().int().min(50),
  currency: z.string().trim().min(3).max(3).default("usd"),
  appointmentId: z.string().uuid().optional(),
  patientId: z.string().uuid(),
});

