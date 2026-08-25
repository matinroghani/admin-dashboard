import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import PersonAddAltRoundedIcon from "@mui/icons-material/PersonAddAltRounded";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import SystemUpdateAltRoundedIcon from "@mui/icons-material/SystemUpdateAlt";

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Typography,
} from "@mui/material";

import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineSeparator,
} from "@mui/lab";

const activities = [
  {
    title: "کاربر جدید ثبت‌نام کرد",
    description: "علی رضایی حساب کاربری جدید ایجاد کرد.",
    time: "۵ دقیقه پیش",
    icon: <PersonAddAltRoundedIcon fontSize="small" />,
  },
  {
    title: "سفارش جدید ثبت شد",
    description: "سفارش شماره #10254 با موفقیت ایجاد شد.",
    time: "۱۸ دقیقه پیش",
    icon: <ShoppingBagRoundedIcon fontSize="small" />,
  },
  {
    title: "اطلاعات کاربر ویرایش شد",
    description: "اطلاعات پروفایل مریم احمدی بروزرسانی شد.",
    time: "۱ ساعت پیش",
    icon: <EditRoundedIcon fontSize="small" />,
  },
  {
    title: "گزارش ماهانه ایجاد شد",
    description: "گزارش عملکرد فروش آماده دانلود است.",
    time: "۳ ساعت پیش",
    icon: <AssessmentRoundedIcon fontSize="small" />,
  },
  {
    title: "نسخه جدید منتشر شد",
    description: "بروزرسانی نسخه ۱.۰.۱ با موفقیت انجام شد.",
    time: "دیروز",
    icon: <SystemUpdateAltRoundedIcon fontSize="small" />,
  },
];

export default function RecentActivities() {
  return (
    <Card
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: "16px",
      }}
    >
      <CardHeader
        title={
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            فعالیت‌های اخیر
          </Typography>
        }
        subheader="آخرین رویدادهای ثبت شده در سیستم"
        action={
          <Button
            variant="outlined"
            endIcon={<VisibilityRoundedIcon />}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
            }}
          >
            مشاهده همه
          </Button>
        }
      />

      <Divider />

      <CardContent>
        <Timeline
          sx={{
            m: 0,
            p: 0,

            "& .MuiTimelineItem-root:before": {
              display: "none",
            },
          }}
        >
          {activities.map((activity, index) => (
            <TimelineItem key={activity.title}>
              <TimelineSeparator>
                <TimelineDot
                  color="primary"
                  sx={{
                    boxShadow: "none",
                  }}
                >
                  {activity.icon}
                </TimelineDot>

                {index !== activities.length - 1 && (
                  <TimelineConnector />
                )}
              </TimelineSeparator>

              <TimelineContent
                sx={{
                  pb: 4,
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: ".95rem",
                  }}
                >
                  {activity.title}
                </Typography>

                <Typography
                  sx={{
                    mt: .5,
                    fontSize: ".85rem",
                    color: "text.secondary",
                  }}
                >
                  {activity.description}
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    fontSize: ".75rem",
                    color: "text.disabled",
                  }}
                >
                  {activity.time}
                </Typography>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardContent>
    </Card>
  );
}