"use client";

import { CacheProvider } from "@emotion/react";
import { CssBaseline, ThemeProvider } from "@mui/material";

import rtlCache from "./rtlCache";
import theme from "./theme";

type Props = {
  children: React.ReactNode;
};

export default function ThemeRegistry({ children }: Props) {
  return (
    <CacheProvider value={rtlCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}