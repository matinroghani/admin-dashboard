"use client";

import {
  Alert,
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

export default function UserStatus() {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        border: 1,
        borderColor: "divider",
        borderRadius: 4,
      }}
    >
      <Stack spacing={3}>
        {/* Header */}
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            وضعیت کاربر
          </Typography>

          <Chip label="فعال" color="success" size="small" />
        </Stack>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            lineHeight: 1.9,
          }}
        >
          وضعیت دسترسی این کاربر به پنل مدیریت را از این بخش مشاهده و مدیریت
          کنید.
        </Typography>

        {/* Status */}
        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            bgcolor: "background.default",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
            }}
            spacing={2}
          >
            <Box>
              <Typography variant="caption" color="text.secondary">
                وضعیت فعلی
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontWeight: 600,
                }}
              >
                حساب فعال است
              </Typography>
            </Box>

            <Switch defaultChecked color="success" />
          </Stack>
        </Paper>

        {/* Buttons */}
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <Button variant="contained" fullWidth>
            فعال کردن
          </Button>

          <Button variant="outlined" color="error" fullWidth>
            غیرفعال کردن
          </Button>
        </Stack>

        {/* Note */}
        <Alert severity="info" variant="outlined">
          <Typography
            variant="body2"
            sx={{
              fontWeight: 700,
              mb: 0.5,
            }}
          >
            توجه
          </Typography>

          <Typography variant="body2">
            با غیرفعال شدن حساب، کاربر تا زمان فعال‌سازی مجدد امکان ورود به پنل
            را نخواهد داشت.
          </Typography>
        </Alert>
      </Stack>
    </Paper>
  );
}
