import { Path } from "react-hook-form";
import { RegisterFormData } from "../schemas/auth/registerSchema";

import {
  MdBadge,
  MdAlternateEmail,
  MdEmail,
  MdPhoneAndroid,
  MdOutlinePassword,
} from "react-icons/md";

interface TextFieldConfig {
  name: Path<RegisterFormData>;
  label: string;
  placeholder: string;
  icon: React.ElementType;
  type?: string;
}

export const textFieldConfig: TextFieldConfig[] = [
  {
    name: "fullname",
    label: "نام و نام خانوادگی",
    icon: MdBadge,
    placeholder: "نام کامل خود را وارد کنید",
  },
  {
    name: "username",
    label: "نام کاربری",
    icon: MdAlternateEmail,
    placeholder: "نام کاربری خود را وارد کنید",
  },
  {
    name: "email",
    label: "ایمیل",
    icon: MdEmail,
    placeholder: "example@email.com",
  },
  {
    name: "phoneNumber",
    label: "شماره تلفن",
    icon: MdPhoneAndroid,
    placeholder: "09123456789",
  },
  {
    name: "password",
    label: "رمز عبور",
    icon: MdOutlinePassword,
    placeholder: "••••••••",
    type: "password",
  },
  {
    name: "confirmPassword",
    label: "تکرار رمز عبور",
    icon: MdOutlinePassword,
    placeholder: "••••••••",
    type: "password",
  },
];
