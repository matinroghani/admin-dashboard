"use client";

import {
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import { useAppSelector } from "@/src/hooks/useAppSelector";
import { formatJalaliDate } from "@/src/utils/date";
import { roleConfig } from "@/src/utils/role";
import UserAvatar from "../../userAvatar/UserAvatar";

export default function UserDetails() {
  const { selectedUser } = useAppSelector((state) => state.users);

  const role = selectedUser ? roleConfig[selectedUser.role] : null;
  const Icon = role?.icon;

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
      {/* Header */}
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          px: 3,
          py: 2.5,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          جزئیات کاربر
        </Typography>

        <Button variant="outlined" size="small" startIcon={<EditRoundedIcon />}>
          ویرایش
        </Button>
      </Stack>
      {selectedUser ? (
        <>
          {/* Profile */}
          <Stack
            spacing={2}
            sx={{
              alignItems: "center",
              px: 3,
              py: 4,
            }}
          >
            <UserAvatar
              sx={{
                width: 96,
                height: 96,
              }}
            />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
              }}
            >
              {selectedUser?.fullName}
            </Typography>

            <Chip
              label={role?.label}
              color={role?.color}
              icon={Icon ? <Icon /> : undefined}
              size="small"
            />
          </Stack>

          <Divider />

          {/* Information */}
          <Stack
            spacing={2.5}
            sx={{
              p: 3,
            }}
          >
            <Box>
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  شناسه
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                  }}
                >
                  #{selectedUser?.displayId}
                </Typography>
              </Stack>

              <Divider sx={{ mt: 2.5 }} />

              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  mt: 2.5,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  ایمیل
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                  }}
                >
                  {selectedUser?.email}
                </Typography>
              </Stack>

              <Divider sx={{ mt: 2.5 }} />

              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  mt: 2.5,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  شماره تماس
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                  }}
                >
                  {selectedUser?.phoneNumber}
                </Typography>
              </Stack>

              <Divider sx={{ mt: 2.5 }} />

              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  mt: 2.5,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  نقش
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                  }}
                >
                  {role?.label}
                </Typography>
              </Stack>

              <Divider sx={{ mt: 2.5 }} />

              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  mt: 2.5,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  تاریخ عضویت
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                  }}
                >
                  {formatJalaliDate(selectedUser?.createdAt)}
                </Typography>
              </Stack>

              <Divider sx={{ mt: 2.5 }} />

              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  mt: 2.5,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  آخرین ورود
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                  }}
                >
                  امروز، ۱۰:۴۵
                </Typography>
              </Stack>
            </Box>
          </Stack>

          <Divider />

          {/* Footer */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              p: 3,
            }}
          >
            <Button variant="contained" fullWidth>
              مشاهده پروفایل
            </Button>

            <Button variant="outlined" fullWidth>
              ارسال پیام
            </Button>
          </Stack>
        </>
      ) : (
        <Stack
          sx={{
            alignItems: "center",
            justifyContent: "center",
            minHeight: 500,
            p: 4,
          }}
          spacing={2}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            کاربری انتخاب نشده است
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              textAlign: "center",
            }}
          >
            برای مشاهده جزئیات، روی آیکون چشم یکی از کاربران کلیک کنید.
          </Typography>
        </Stack>
      )}
    </Paper>
  );
}
