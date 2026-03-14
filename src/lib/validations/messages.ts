import { z } from "zod";

export const messageCreateSchema = z.object({
  recipientId: z.string().uuid(),
  body: z.string().trim().min(1).max(2000),
  documentId: z.string().uuid().optional(),
});

export const messageListSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
});
