import { z } from "zod";

export const patientCreateSchema = z.object({
  profileId: z.string().uuid(),
  dateOfBirth: z.string().optional(),
  gender: z.string().trim().max(64).optional(),
});

export const patientListSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
});
