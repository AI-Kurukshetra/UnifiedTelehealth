import { z } from "zod";

export const providerCreateSchema = z.object({
  profileId: z.string().uuid(),
  npi: z.string().trim().max(32).optional(),
  title: z.string().trim().max(128).optional(),
});

export const providerListSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
});
