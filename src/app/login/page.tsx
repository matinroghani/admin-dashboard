"use client";

import { Box, Paper, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useEffect } from "react";
import LoginForm from "./components/LoginForm";
import { seedUser } from "@/src/utils/initialUser";

const styles = {
  mainBox: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "32px",
    background: [
      "radial-gradient(circle at top right, rgba(37, 99, 235, 0.08), transparent 35%)",
      "radial-gradient(circle at bottom left, rgba(37, 99, 235, 0.05), transparent 30%)",
      "var(--color-background)",
    ].join(","),
  },
  paper: {
    width: "100%",
    maxWidth: "460px",
    bgcolor: "var(--color-surface)",
    border: "1px solid var(--color-border-light)",
    borderRadius: "28px",
    padding: "40px",
    display: "flex",
    flexDirection: "column",
    gap: "32px",
    boxShadow: "var(--shadow-lg)",
    transition: "transform var(--transition), box-shadow var(--transition)",
    animation: "fadeUp 0.45s ease",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "var(--shadow-xl)",
    },
  },
  logoBox: {
    width: 72,
    height: 72,
    borderRadius: "var(--radius-lg)",
    background: "linear-gradient(135deg, var(--color-primary), #60a5fa)",
  },
  title: {
    m: 0,
    fontWeight: 800,
    color: "var(--color-text)",
  },
  subtitle: {
    m: 0,
    color: "var(--color-text-secondary)",
    lineHeight: 1.8,
  },
  footer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "var(--space-sm)",
    color: "var(--color-text-secondary)",
  },
  registerLink: {
    border: "none",
    background: "transparent",
    color: "var(--color-primary)",
    fontSize: "14px",
    cursor: "pointer",
    transition: "var(--transition-fast)",
    textDecoration: "none",
    fontWeight: 600,
    "&:hover": {
      color: "var(--color-primary-dark)",
      textDecoration: "underline",
    },
  },
} as const;

export default function Login() {
  useEffect(() => {
    seedUser();
  }, []);

  return (
    <Box component="main" sx={styles.mainBox}>
      <Paper sx={styles.paper}>
        {/* Header */}
        <Stack
          sx={{
            spacing: 2,
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Box sx={styles.logoBox} />
          <Typography variant="h4" component="h1" sx={styles.title}>
            ورود به پنل مدیریت
          </Typography>
          <Typography variant="body2" sx={styles.subtitle}>
            برای ادامه وارد حساب کاربری خود شوید.
          </Typography>
        </Stack>

        {/* Form */}
        <LoginForm />

        {/* Footer */}
        <Box sx={styles.footer}>
          <Typography variant="body2">حساب کاربری ندارید؟</Typography>
          <Link href="/register" style={styles.registerLink}>
            ایجاد حساب
          </Link>
        </Box>
      </Paper>
    </Box>
  );
}
