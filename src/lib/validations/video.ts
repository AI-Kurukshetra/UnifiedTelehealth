import { z } from "zod";

export const videoSessionCreateSchema = z.object({
  appointmentId: z.string().uuid(),
});

