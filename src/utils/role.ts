import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";

export const roleConfig = {
  admin: {
    label: "مدیر",
    color: "primary",
    icon: AdminPanelSettingsRoundedIcon,
  },

  editor: {
    label: "ویرایشگر",
    color: "secondary",
    icon: EditRoundedIcon,
  },

  user: {
    label: "کاربر",
    color: "default",
    icon: PersonRoundedIcon,
  },
} as const;