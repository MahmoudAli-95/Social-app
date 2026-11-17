import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "Fullname must be at least 2 chars")
      .max(50, "Fullname must be at most 50 chars"),

    username: z
      .string()
      .min(2, "username must be at least 2 chars")
      .max(20, "username must be at most 20 chars"),

    email: z.string().email("please enter valid email"),

    password: z
      .string()
      .min(8, "password must be at least 8 chars")
      .regex(/[A-Z]/, "password must contain at least one capital letter")
      .regex(/[a-z]/, "password must contain at least one small letter")
      .regex(/[0-9]/, "password must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "password must contain at least one eChar"),

    rePassword: z
      .string()
      .min(8, "password must be at least 8 chars")
      .regex(/[A-Z]/, "password must contain at least one capital letter")
      .regex(/[a-z]/, "password must contain at least one small letter")
      .regex(/[0-9]/, "password must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "password must contain at least one eChar"),

    dateOfBirth: z
      .string()
      .nonempty("Date of birth is required")
      .refine((value) => {
        const selectedYear = new Date(value).getFullYear();
        const currentYear = new Date().getFullYear();
        return currentYear - selectedYear >= 16;
      }, "your age must be greater than or equal to 16 years"),

    gender: z.enum(["male", "female"], {
      message: "please choose your gender",
    }),
  })
  .refine((data) => {
    return data.password === data.rePassword;
  }, {
    message: "password not match",
    path: ["rePassword"],
  });

export type RegisterFormScheme = z.infer<typeof registerSchema>