"use client";

import {
  Avatar,
  Badge,
  Box,
  Divider,
  IconButton,
  InputBase,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";

export default function AppHeader() {
  return (
    <Box
      component="header"
      sx={{
        padding: 2,
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        px: 3,
        position: "sticky",
        top: 0,
        zIndex: 1100,
      }}
    >
      <Stack direction="row" spacing={2} sx={{ alignItems: "center", gap: 2 }}>
        <Tooltip title="منو">
          <IconButton
            sx={{
              width: 42,
              height: 42,
              bgcolor: "grey.100",
              borderRadius: 2,
              "&:hover": { bgcolor: "primary.50" },
            }}
          >
            <MenuRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Paper
          elevation={0}
          sx={{
            width: 340,
            height: 46,
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            px: 2,
            gap: 1.5,
            borderRadius: 99,
            bgcolor: "grey.100",
            border: 1,
            borderColor: "divider",
            transition: ".2s",
            "&:focus-within": { borderColor: "primary.main" },
          }}
        >
          <SearchRoundedIcon sx={{ color: "text.secondary", fontSize: 20 }} />
          <InputBase
            placeholder="جستجو در کاربران، سفارش‌ها و محصولات..."
            sx={{ flex: 1 }}
          />
        </Paper>
      </Stack>

      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Tooltip title="اعلان‌ها">
          <IconButton
            sx={{ width: 42, height: 42, bgcolor: "grey.100", borderRadius: 2 }}
          >
            <Badge color="error" badgeContent={3}>
              <NotificationsNoneRoundedIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        <Tooltip title="پیام‌ها">
          <IconButton
            sx={{ width: 42, height: 42, bgcolor: "grey.100", borderRadius: 2 }}
          >
            <Badge color="primary" badgeContent={5}>
              <MailOutlineRoundedIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        <Tooltip title="تنظیمات">
          <IconButton
            sx={{ width: 42, height: 42, bgcolor: "grey.100", borderRadius: 2 }}
          >
            <SettingsOutlinedIcon />
          </IconButton>
        </Tooltip>

        <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            alignItems: "center",
          }}
        >
          <Avatar
            sx={{
              width: 44,
              height: 44,
              bgcolor: "primary.main",
              fontWeight: 700,
            }}
          >
            م
          </Avatar>
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <Typography sx={{ fontSize: ".95rem", fontWeight: 700 }}>
              متین پارسا
            </Typography>
            <Typography sx={{ fontSize: ".8rem", color: "text.secondary" }}>
              مدیر سیستم
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
}
