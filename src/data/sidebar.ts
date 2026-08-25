import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import GroupRoundedIcon from "@mui/icons-material/GroupRounded";
import ShoppingCartRoundedIcon from "@mui/icons-material/ShoppingCartRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import MailRoundedIcon from "@mui/icons-material/MailRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";

export const menuItems = [
  {
    title: "داشبورد",
    icon: DashboardRoundedIcon,
    path: "/panel/dashboard",
  },
  {
    title: "کاربران",
    icon: GroupRoundedIcon,
    path: "/panel/users",
  },
  {
    title: "سفارش‌ها",
    icon: ShoppingCartRoundedIcon,
    path: "/panel/orders",
  },
  {
    title: "محصولات",
    icon: Inventory2RoundedIcon,
    path: "/panel/products",
  },
  {
    title: "گزارش‌ها",
    icon: AssessmentRoundedIcon,
    path: "/panel/reports",
  },
  {
    title: "پیام‌ها",
    icon: MailRoundedIcon,
    path: "/panel/messages",
  },
  {
    title: "تنظیمات",
    icon: SettingsRoundedIcon,
    path: "/panel/settings",
  },
  {
    title: "خروج",
    icon: PowerSettingsNewIcon,
    action: "logout",
  },
];