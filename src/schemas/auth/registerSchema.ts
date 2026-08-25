import z from "zod";

export const registerSchema = z
  .object({
    fullname: z
      .string()
      .trim()
      .min(1, "نام کامل الزامی است.")
      .min(3, "نام کامل باید حداقل 6 کاراکتر باشد.")
      .max(15, "نام کاربری حداکثر باید 20 کاراکتر باشد."),
    username: z
      .string()
      .trim()
      .min(1, "نام کاربری الزامی است.")
      .min(3, "نام کاربری باید حداقل 3 کاراکتر باشد.")
      .max(15, "نام کاربری حداکثر باید 15 کاراکتر باشد."),

    email: z
      .string()
      .trim()
      .min(1, "ایمیل الزامی است.")
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "ایمیل معتبر نیست!",
      ),

    phoneNumber: z
      .string()
      .trim()
      .min(1, " شماره تلفن الزامی است.")
      .min(11, "شماره تلفن  باید 11 کاراکتر باشد.")
      .max(11, "شماره تلفن باید ۱۱ کاراکتر باشد."),
    password: z
      .string()
      .trim()
      .min(1, "رمز عبور  الزامی است.")
      .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),

    confirmPassword: z.string().trim().min(8, "تکرار رمز عبور الزامی است."),

    acceptTerms: z.boolean().refine((val) => val === true, {
      message: "پذیرفتن قوانین الزامی است.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمز عبور و تکرار آن برابر نیستند..",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
