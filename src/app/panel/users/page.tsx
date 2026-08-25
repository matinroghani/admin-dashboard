"use client";

import { Box, Button, Grid, Stack, Typography } from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import UsersTable from "@/src/components/users/UsersTable/UsersTable";
import UserDetails from "@/src/components/users/UserDetails/UserDetails";
import UserStatus from "@/src/components/users/UserStatus/UserStatus";
import UserSearch from "@/src/components/users/UserSearch/UserSearch";
import { useState } from "react";
import { useAppSelector } from "@/src/hooks/useAppSelector";
import AddUserDialog from "../../../components/users/AddUserDialog/AddUserDialog";
import { useAppDispatch } from "@/src/hooks/useAppDispatch";
import { getUsersThunk } from "@/src/store/slices/userSlice";

export default function Users() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false)

  const { users, loading } = useAppSelector((state) => state.users);
  const value = search.trim().toLowerCase();

  const dispatch = useAppDispatch()

const filteredUsers =
  value === ""
    ? users
    : users.filter((user) =>
        user.fullName.toLowerCase().includes(value) ||
        user.username.toLowerCase().includes(value) ||
        user.email.toLowerCase().includes(value) ||
        user.phoneNumber?.includes(value) ||
        user.id.toString().includes(value)
      );

  return (
    <Stack spacing={3}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "stretch", md: "center" },
        }}
        spacing={2}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
            }}
          >
            مدیریت کاربران
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            مدیریت کاربران، مشاهده اطلاعات، تغییر وضعیت و جستجو
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => setOpen(true)}
          startIcon={<AddRoundedIcon />}
          sx={{
            alignSelf: {
              xs: "stretch",
              md: "auto",
            },
          }}
        >
          افزودن کاربر
        </Button>
      </Stack>

      {/* Search */}
      <UserSearch
        search={search}
        setSearch={setSearch}
        count={filteredUsers.length}
      />

      {/* Content */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <UsersTable
            users={filteredUsers}
            totalUsers={users.length}
            loading={loading}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack
            spacing={3}
            sx={{
              position: {
                xl: "sticky",
              },
              top: 90,
            }}
          >
            <UserDetails />
            <UserStatus />
          </Stack>
        </Grid>
      </Grid>
      <AddUserDialog
      open={open}
      onClose={() => {setOpen(false)
        dispatch(getUsersThunk())
      }}
      />
    </Stack>
  );
}
