import { Button, Stack, Typography } from "@mui/material";
import Link from "next/link";

export default function RegisterFooter() {
  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography
        sx={{ fontSize: ".9rem", color: "var(--color-text-secondary)" }}
      >
        قبلاً حساب کاربری ساخته‌اید؟
      </Typography>
      <Button
        component={Link}
        href="/login"
        disableRipple
        sx={{
          minWidth: "auto",
          p: 0,
          color: "var(--color-primary)",
          fontWeight: 600,
          textTransform: "none",
          "&:hover": {
            backgroundColor: "transparent",
            color: "var(--color-primary-hover)",
          },
        }}
      >
        ورود
      </Button>
    </Stack>
  );
}
