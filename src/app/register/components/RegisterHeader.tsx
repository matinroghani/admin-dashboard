import { Box, Stack, Typography } from "@mui/material";

export default function RegisterHeader() {
  return (
              <Stack
            spacing={3}
            sx={{
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: "var(--radius-lg)",
                background:
                  "linear-gradient(135deg,var(--color-primary),#60a5fa)",
              }}
            />
            <Stack spacing={1}>
              <Typography
                sx={{
                  fontSize: "1.75rem",
                  fontWeight: 800,
                  color: "var(--color-text)",
                }}
              >
                ایجاد حساب کاربری
              </Typography>
              <Typography
                sx={{ fontSize: ".9rem", color: "var(--color-text-secondary)" }}
              >
                برای استفاده از پنل مدیریت، اطلاعات خود را وارد کنید.
              </Typography>
            </Stack>
          </Stack>
  )
}
