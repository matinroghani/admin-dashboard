import z from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "ایمیل الزامی است.")
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "ایمیل معتبر نیست!",
    ),
  password: z
    .string()
    .min(1, "رمز عبور الزامی است.")
    .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),

  remember: z.boolean(),
});

export type LoginFormData = z.infer<typeof loginSchema>