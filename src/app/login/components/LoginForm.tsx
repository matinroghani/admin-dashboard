"use client";

import {
  Box,
  Stack,
  TextField,
  Button,
  Checkbox,
  InputAdornment,
  Typography,
  SxProps,
  Theme,
  IconButton,
} from "@mui/material";

import { MdVisibility, MdVisibilityOff } from "react-icons/md";

import { MdAlternateEmail, MdOutlinePassword } from "react-icons/md";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { LoginFormData, loginSchema } from "@/src/schemas/auth/loginSchema";
import { useAppDispatch } from "@/src/hooks/useAppDispatch";
import { useAppSelector } from "@/src/hooks/useAppSelector";
import { loginThunk } from "@/src/store/slices/authSlice";
import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const textFieldSx: SxProps<Theme> = {
  "& .MuiOutlinedInput-root": {
    height: 58,
    borderRadius: 2,
    bgcolor: "#f9fafb",
    transition: ".25s",

    "& fieldset": {
      borderColor: "#e5e7eb",
    },

    "&:hover fieldset": {
      borderColor: "#2563eb",
    },

    "& .MuiOutlinedInput-root": {
      height: 58,
      borderRadius: 2,
      bgcolor: "#f9fafb",
      transition: ".25s",

      "& fieldset": {
        borderColor: "#e5e7eb",
      },

      "&:hover fieldset": {
        borderColor: "#2563eb",
      },

      "&.Mui-focused": {
        bgcolor: "#fff",
        boxShadow: "0 0 0 4px rgba(37,99,235,.08)",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#2563eb",
      },
    },
  },

  "& .MuiInputBase-input": {
    fontSize: 15,
    paddingRight: "12px",
  },
};

const submitButtonSx: SxProps<Theme> = {
  height: 58,
  borderRadius: 2,
  fontSize: 15,
  fontWeight: 700,

  background: "linear-gradient(135deg,#2563eb,#3b82f6)",

  transition: ".3s",

  "&:hover": {
    background: "linear-gradient(135deg,#2563eb,#3b82f6)",

    transform: "translateY(-2px)",

    boxShadow: "0 18px 35px rgba(37,99,235,.28)",
  },
};

const textFieldConfig = [
  {
    name: "email",
    label: "ایمیل",
    placeholder: "ایمیل خود را وارد کنید.",
    icon: MdAlternateEmail,
    type: "email",
  },
  {
    name: "password",
    label: "رمز عبور",
    placeholder: "رمز عبور خود را وارد کنید.",
    icon: MdOutlinePassword,
    type: "password",
  },
] as const;

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const dispatch = useAppDispatch();

  const { loading } = useAppSelector((state) => state.auth);

  const router = useRouter();

  const onSubmit = async (data: LoginFormData) => {
    try {
      await dispatch(
        loginThunk({
          email: data.email,
          password: data.password,
        }),
      ).unwrap();
      toast.success("ورود کاربر با موفقیت انجام شد.");
      router.replace("/panel/dashboard");
    } catch (error) {
      toast.error(error as string);
    }
  };

  return (
    <Stack
      component="form"
      spacing={3}
      sx={{ width: "100%" }}
      onSubmit={handleSubmit(onSubmit)}
    >
      {textFieldConfig.map((field) => (
        <Stack key={field.name} spacing={1}>
          <Typography
            sx={{
              fontSize: ".9rem",
              fontWeight: 600,
              color: "var(--color-text)",
            }}
          >
            {field.label}
          </Typography>

          <TextField
            fullWidth
            type={
              field.name === "password"
                ? showPassword
                  ? "text"
                  : "password"
                : field.type
            }
            placeholder={field.placeholder}
            {...register(field.name)}
            error={!!errors[field.name]}
            helperText={errors[field.name]?.message}
            sx={textFieldSx}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <field.icon />
                  </InputAdornment>
                ),

                endAdornment:
                  field.name === "password" ? (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                      </IconButton>
                    </InputAdornment>
                  ) : undefined,
              },
            }}
          />
        </Stack>
      ))}

      <Box
        component="label"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          cursor: "pointer",
        }}
      >
        <Checkbox {...register("remember")} />

        <Typography>مرا به خاطر بسپار</Typography>
      </Box>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        disabled={loading}
        sx={submitButtonSx}
      >
        {loading ? "در حال ورود..." : "ورود"}
      </Button>
    </Stack>
  );
}
