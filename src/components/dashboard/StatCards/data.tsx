import type { ReactNode } from "react";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

export interface StatItem {
  title: string;
  value: string;
  description: string;
  badge: string;
  icon: ReactNode;
}

const statsData: StatItem[] = [
  {
    title: "کل فروش",
    value: "۲۴۵,۸۰۰,۰۰۰ تومان",
    description: "نسبت به ماه گذشته افزایش داشته است.",
    badge: "+12%",
    icon: <PaymentsRoundedIcon />, 
  },
  {
    title: "سفارش‌های جدید",
    value: "۱,۲۸۴",
    description: "سفارش ثبت شده در این ماه.",
    badge: "+8%",
    icon: <ShoppingBagRoundedIcon />,
  },
  {
    title: "کاربران فعال",
    value: "۵,۷۴۲",
    description: "کاربران فعال در ۳۰ روز اخیر.",
    badge: "+18%",
    icon: <GroupsRoundedIcon />,
  },
  {
    title: "درآمد خالص",
    value: "۸۷,۳۰۰,۰۰۰ تومان",
    description: "درآمد خالص ثبت شده امروز.",
    badge: "+4%",
    icon: <TrendingUpRoundedIcon />,
  },
];

export default statsData;



