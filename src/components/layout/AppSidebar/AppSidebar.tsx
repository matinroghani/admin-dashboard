"use client";
import {
  Avatar,
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremium";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch } from "@/src/hooks/useAppDispatch";
import { logoutThunk } from "@/src/store/slices/authSlice";
import { menuItems } from "@/src/data/sidebar";

export default function AppSidebar() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const pathname = usePathname();

  const handleLogout = async () => {
    await dispatch(logoutThunk());
    console.log("logged out!")
    router.replace("/login");

  };

  return (
    <Box
      component="aside"
      sx={{
        width: {
          xs: 88,
          lg: 280,
        },
        height: "100vh",
        bgcolor: "background.paper",
        borderLeft: 1,
        borderColor: "divider",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: {
          xs: 2,
          lg: 3,
        },
        position: "sticky",
        top: 0,
        flexShrink: 0,
      }}
    >
      <Box>
        {/* Logo */}

        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: "center",
            justifyContent: {
              xs: "center",
              lg: "flex-start",
            },
            mb: 5,
          }}
        >
          <Avatar
            sx={{
              width: 50,
              height: 50,
              bgcolor: "primary.main",
            }}
          >
            <AdminPanelSettingsRoundedIcon />
          </Avatar>

          <Box
            sx={{
              display: {
                xs: "none",
                lg: "block",
              },
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "1.15rem",
              }}
            >
              Admin Dashboard
            </Typography>

            <Typography
              sx={{
                fontSize: ".8rem",
                color: "text.secondary",
              }}
            >
              نسخه 2025
            </Typography>
          </Box>
        </Stack>

        {/* Menu */}

        <List
          disablePadding
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          {menuItems.map((item) =>{ 
            const Icon = item.icon
            return(

            <ListItemButton
              key={item.title}
              selected={pathname === item.path}
              onClick={() => {
                if (item.action === "logout") {
                  handleLogout();
                  return;
                }
                if (item.path) {
                  router.push(item.path);
                }
              }}
              sx={{
                height: 52,
                borderRadius: 2,
                px: {
                  xs: 0,
                  lg: 2.25,
                },
                justifyContent: {
                  xs: "center",
                  lg: "flex-start",
                },

                "&.Mui-selected": {
                  bgcolor: "primary.main",
                  color: "#fff",
                  boxShadow: 3,

                  "& .MuiListItemIcon-root": {
                    color: "#fff",
                  },

                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                },

                "&:hover": {
                  bgcolor: "primary.50",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: {
                    xs: "auto",
                    lg: 40,
                  },
                  color: "text.secondary",
                }}
              >
                <Icon/>
              </ListItemIcon>

              <ListItemText
                primary={item.title}
                sx={{
                  display: {
                    xs: "none",
                    lg: "block",
                  },

                  "& .MuiTypography-root": {
                    fontWeight: 500,
                  },
                }}
              />
            </ListItemButton>
            )
          })}
        </List>
      </Box>

      {/* Premium Card */}

      <Paper
        elevation={0}
        sx={{
          display: {
            xs: "none",
            lg: "flex",
          },
          alignItems: "center",
          gap: 2,
          p: 2.5,
          borderRadius: "16px",
          color: "#fff",
          background: "linear-gradient(135deg,#2563eb 0%, #3b82f6 100%)",
        }}
      >
        <Avatar
          sx={{
            bgcolor: "rgba(255,255,255,.2)",
            color: "#fff",
          }}
        >
          <WorkspacePremiumRoundedIcon />
        </Avatar>

        <Stack>
          <Typography
            sx={{
              fontWeight: 700,
              color: "#fff",
            }}
          >
            اشتراک Professional
          </Typography>

          <Typography
            sx={{
              fontSize: ".8rem",
              color: "rgba(255,255,255,.85)",
            }}
          >
            تا ۲۴ شهریور ۱۴۰۵ فعال است.
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
