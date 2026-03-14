import { z } from "zod";

export const reminderCreateSchema = z.object({
  channel: z.enum(["email", "sms", "push"]),
  scheduledAt: z.string().datetime(),
  message: z.string().trim().min(1).max(500).optional(),
});

