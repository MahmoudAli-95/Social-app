import * as z from "zod";

export const logInSchema = z.object({
  email: z.string().email("please enter valid email"),
  password: z
    .string()
    .min(8, "password must be at least 8 chars")
    .regex(/[A-Z]/, "password must contain at least one capital letter")
    .regex(/[a-z]/, "password must contain at least one small letter")
    .regex(/[0-9]/, "password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "password must contain at least one eChar"),
});

export type LoginFormScheme = z.infer<typeof logInSchema>;
