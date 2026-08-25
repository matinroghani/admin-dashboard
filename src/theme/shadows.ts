import { Shadows } from "@mui/material/styles";

export const shadows: Shadows = [
  "none",
  "0 1px 2px rgba(15,23,42,.05)",
  "0 2px 8px rgba(15,23,42,.06)",
  "0 4px 12px rgba(15,23,42,.08)",
  "0 8px 24px rgba(15,23,42,.10)",
  "0 12px 32px rgba(15,23,42,.12)",
  ...Array(19).fill("0 12px 32px rgba(15,23,42,.12)")
] as Shadows;