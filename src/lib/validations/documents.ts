import { z } from "zod";

export const documentCreateSchema = z.object({
  fileName: z.string().trim().min(1).max(255),
  mimeType: z.string().trim().max(255).optional(),
  filePath: z.string().trim().max(500).optional(),
});
