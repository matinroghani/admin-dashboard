"use client";

import { useEffect } from "react";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { getCurrentUserThunk } from "../store/slices/authSlice";

interface Props {
  children: React.ReactNode;
}

export default function AuthProvider({ children }: Props) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getCurrentUserThunk());
  }, [dispatch]);

  return <>{children}</>;
}
