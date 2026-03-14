import { z } from "zod";

export const authEmailSchema = z.object({
  email: z.string().trim().email(),
});

export const authSignupSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email(),
});

export const authLoginWithPasswordSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(72),
});

export const authSignupWithPasswordSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email(),
  password: z.string().min(8).max(72),
});

export const profileUpdateSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
});

export const passwordUpdateSchema = z
  .object({
    password: z.string().min(8).max(72),
    confirmPassword: z.string().min(8).max(72),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
