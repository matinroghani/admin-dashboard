"use client";

import { Box, Paper, Stack } from "@mui/material";
import RegisterHeader from "./components/RegisterHeader";
import RegisterFooter from "./components/RegisterFooter";
import UserForm from "@/src/components/users/UserForm/UserForm";

export default function Register() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: { xs: 3, sm: 5 },
        background: `
        radial-gradient(circle at top left, rgba(37,99,235,.08), transparent 35%),
        radial-gradient(circle at bottom right, rgba(37,99,235,.05), transparent 30%)
      `,
        bgcolor: "var(--color-background)",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 500,
          p: { xs: 3.5, sm: 5 },
          borderRadius: "var(--radius-2xl)",
          background: "var(--color-surface)",
          border: "1px solid var(--color-border-light)",
          boxShadow: "var(--shadow-lg)",
          transition: "var(--transition)",
          "&:hover": { transform: "translateY(-4px)" },
        }}
      >
        <Stack spacing={5}>
          {/* Header */}
          <RegisterHeader />

          {/* Form */}
          <UserForm />

          {/* Footer */}
          <RegisterFooter />
        </Stack>
      </Paper>
    </Box>
  );
}
