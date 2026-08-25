"use client";

import { ReactNode, useEffect } from "react";
import { Box } from "@mui/material";

import AppSidebar from "@/src/components/layout/AppSidebar/AppSidebar";
import AppHeader from "@/src/components/layout/AppHeader/AppHeader";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/src/hooks/useAppDispatch";
import { getCurrentUserThunk } from "@/src/store/slices/authSlice";
import { useAppSelector } from "@/src/hooks/useAppSelector";
import Loader from "@/src/components/loader/Loader";

interface PanelLayoutProps {
  children: ReactNode;
}

export default function PanelLayout({ children }: PanelLayoutProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated, initialized } = useAppSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    dispatch(getCurrentUserThunk());
  }, [dispatch]);

  useEffect(() => {
    if (!initialized) return;

    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [initialized, isAuthenticated, router]);

  if (!initialized) {
    return <Loader/>;
  }
  if (!isAuthenticated) {
    return <h2> <Loader/></h2>;
  }

  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        bgcolor: "grey.50",
      }}
    >
      <AppSidebar />

      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <AppHeader />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            overflowY: "auto",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
