"use client";

import { textFieldConfig } from "@/src/data/registerConfig";
import { useAppDispatch } from "@/src/hooks/useAppDispatch";
import {
  RegisterFormData,
  registerSchema,
} from "@/src/schemas/auth/registerSchema";
import { registerThunk } from "@/src/store/slices/authSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Checkbox,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";

import { MdPerson } from "react-icons/md";
import { toast } from "react-toastify";

const inputSX = {
  "& .MuiOutlinedInput-root": {
    height: 56,
    borderRadius: "12px",
    backgroundColor: "var(--color-surface-hover)",
    transition: "var(--transition-fast)",
    "& fieldset": { borderColor: "var(--color-border)" },
    "&:hover fieldset": { borderColor: "var(--color-border)" },
    "&.Mui-focused": {
      backgroundColor: "var(--color-surface)",
      boxShadow: "0 0 0 4px rgba(37,99,235,.08)",
      "& fieldset": { borderColor: "var(--color-primary)", borderWidth: "1px" },
    },
  },
  "& input": {
    color: "var(--color-text)",
    fontSize: ".95rem",
    "&::placeholder": { color: "var(--color-text-muted)", opacity: 1 },
  },
  "& .MuiInputAdornment-root": {
    color: "#9ca3af",
    fontSize: 20,
    marginLeft: 1,
  },
};

const textFieldProps = {
  fullWidth: true,
  sx: inputSX,
  slotProps: {
    input: {
      startAdornment: (
        <InputAdornment position="start">
          <MdPerson />
        </InputAdornment>
      ),
    },
  },
};

interface UserFormProps {
  onSuccess?: () => void;
}

export default function UserForm({ onSuccess }: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullname: "",
      username: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const dispatch = useAppDispatch();

  const router = useRouter();

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await dispatch(
        registerThunk({
          fullname: data.fullname,
          username: data.username,
          email: data.email,
          phoneNumber: data.phoneNumber,
          password: data.password,
        }),
      ).unwrap();
      toast.success("کاربر با موفقیت ثبت نام شد.");
      reset();
      if(onSuccess) {
        onSuccess()
      }else{

        router.push("/login");
      }
    } catch (error) {
      toast.error(error as string);
    }
  };
  return (
    <Stack component="form" spacing={3} onSubmit={handleSubmit(onSubmit)}>
      {textFieldConfig.map((field, index) => (
        <Stack key={index} spacing={1}>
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
            {...textFieldProps}
            type={field.type || "text"}
            placeholder={field.placeholder}
            {...register(field.name)}
            error={!!errors[field.name]}
            helperText={errors[field.name]?.message}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <field.icon />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Stack>
      ))}

      <Controller
        name="acceptTerms"
        control={control}
        render={({ field }) => (
          <>
            <Stack
              spacing={1}
              direction="row"
              sx={{
                alignItems: "center",
              }}
            >
              <Checkbox
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
                sx={{
                  p: 0,
                  "& .MuiSvgIcon-root": {
                    fontSize: 20,
                  },
                }}
              />
              <Typography
                sx={{
                  fontSize: ".9rem",
                  color: "var(--color-text-secondary)",
                }}
              >
                قوانین و شرایط استفاده را می‌پذیرم.
              </Typography>
            </Stack>
            {errors.acceptTerms && (
              <Typography
                color="error"
                sx={{
                  fontSize: 14,
                  mt: 0.5,
                }}
              >
                {errors.acceptTerms.message}
              </Typography>
            )}
          </>
        )}
      />

      <Button
        fullWidth
        variant="contained"
        type="submit"
        disableElevation
        sx={{
          height: 56,
          borderRadius: "var(--radius-md)",
          backgroundColor: "var(--color-primary)",
          color: "#fff",
          fontWeight: 700,
          fontSize: "1rem",
          textTransform: "none",
          transition: "var(--transition)",
          "&:hover": {
            backgroundColor: "var(--color-primary-hover)",
            transform: "translateY(-2px)",
            boxShadow: "var(--shadow-md)",
          },
        }}
      >
        ایجاد حساب
      </Button>
    </Stack>
  );
}
