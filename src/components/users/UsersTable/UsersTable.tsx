"use client";

import {
  Box,
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

import Loader from "../../loader/Loader";

import { roleConfig } from "@/src/utils/role";
import { statusConfig } from "@/src/utils/status";
import { formatJalaliDate } from "@/src/utils/date";
import type { User } from "@/src/types/auth";
import { useAppDispatch } from "@/src/hooks/useAppDispatch";
import { useEffect } from "react";
import { getUsersThunk, setSelectedUser } from "@/src/store/slices/userSlice";
import UserAvatar from "../../userAvatar/UserAvatar";

interface UsersTableProps {
  users: User[];
  totalUsers: number;
  loading: boolean;
}

export default function UsersTable({
  users,
  totalUsers,
  loading,
}: UsersTableProps) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getUsersThunk());
  }, [dispatch]);

  if (loading) {
    return <Loader />;
  }

  return (
    <Paper
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 4,
        overflow: "hidden",
      }}
    >
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          p: 3,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            لیست کاربران
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            تمامی کاربران ثبت شده در سیستم
          </Typography>
        </Box>

        <Chip
          label={`${totalUsers} کاربر`}
          color="primary"
          variant="outlined"
        />
      </Stack>

      <TableContainer>
        <Table sx={{ minWidth: 1100 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "background.default",
              }}
            >
              <TableCell>کاربر</TableCell>
              <TableCell>ایمیل</TableCell>
              <TableCell>شماره تماس</TableCell>
              <TableCell>نقش</TableCell>
              <TableCell>وضعیت</TableCell>
              <TableCell>تاریخ عضویت</TableCell>
              <TableCell align="center">عملیات</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((user) => {
              const role = roleConfig[user.role];
              const status = statusConfig[user.status];

              const RoleIcon = role.icon;
              const StatusIcon = status.icon;

              return (
                <TableRow
                  hover
                  key={user.id}
                  sx={{
                    "& td": {
                      py: 2.5,
                    },
                  }}
                >
                  <TableCell>
                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{
                        alignItems: "center",
                      }}
                    >
                      <UserAvatar
                        sx={{
                          width: 52,
                          height: 52,
                          background: "linear-gradient(135deg,#2563eb,#60a5fa)",
                        }}
                      />

                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 600,
                          }}
                        >
                          {user.fullName}
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                          {user.displayId}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>

                  <TableCell>{user.email}</TableCell>

                  <TableCell>{user.phoneNumber}</TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={role.label}
                      color={role.color}
                      icon={<RoleIcon />}
                      variant="outlined"
                    />
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={status.label}
                      color={status.color}
                      icon={<StatusIcon />}
                    />
                  </TableCell>

                  <TableCell>{formatJalaliDate(user.createdAt)}</TableCell>

                  <TableCell align="center">
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{
                        justifyContent: "center",
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() => dispatch(setSelectedUser(user))}
                      >
                        <VisibilityRoundedIcon fontSize="small" />
                      </IconButton>

                      <IconButton size="small">
                        <EditRoundedIcon fontSize="small" />
                      </IconButton>

                      <IconButton size="small" color="error">
                        <DeleteRoundedIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
