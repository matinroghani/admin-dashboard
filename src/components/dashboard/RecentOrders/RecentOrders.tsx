import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

const orders = [
  {
    id: "#10254",
    customer: "علی رضایی",
    date: "۱۴۰۵/۰۴/۲۹",
    amount: "۲,۳۵۰,۰۰۰ تومان",
    status: "تکمیل شده",
    color: "success",
  },
  {
    id: "#10253",
    customer: "مریم احمدی",
    date: "۱۴۰۵/۰۴/۲۹",
    amount: "۸۹۰,۰۰۰ تومان",
    status: "در انتظار",
    color: "warning",
  },
  {
    id: "#10252",
    customer: "محمد حسینی",
    date: "۱۴۰۵/۰۴/۲۸",
    amount: "۵,۶۰۰,۰۰۰ تومان",
    status: "در حال پردازش",
    color: "primary",
  },
  {
    id: "#10251",
    customer: "نگار کریمی",
    date: "۱۴۰۵/۰۴/۲۸",
    amount: "۱,۴۵۰,۰۰۰ تومان",
    status: "تکمیل شده",
    color: "success",
  },
  {
    id: "#10250",
    customer: "رضا محمدی",
    date: "۱۴۰۵/۰۴/۲۷",
    amount: "۳,۷۰۰,۰۰۰ تومان",
    status: "لغو شده",
    color: "error",
  },
] as const;

export default function RecentOrders() {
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
          <Typography
            variant="h6"
            sx={{ fontWeight: 700 }}
          >
            آخرین سفارش‌ها
          </Typography>
        }
        subheader="جدیدترین سفارش‌های ثبت شده در سیستم"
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

      <CardContent
        sx={{
          p: 0,
        }}
      >
        <TableContainer>
          <Table
            sx={{
              minWidth: 760,
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell>شناسه</TableCell>
                <TableCell>مشتری</TableCell>
                <TableCell>تاریخ</TableCell>
                <TableCell>مبلغ</TableCell>
                <TableCell>وضعیت</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((order) => (
                <TableRow
                  key={order.id}
                  hover
                  sx={{
                    transition: ".2s",

                    "&:hover": {
                      bgcolor: "grey.50",
                    },
                  }}
                >
                  <TableCell
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {order.id}
                  </TableCell>

                  <TableCell>{order.customer}</TableCell>

                  <TableCell>{order.date}</TableCell>

                  <TableCell>{order.amount}</TableCell>

                  <TableCell>
                    <Chip
                      label={order.status}
                      color={order.color}
                      size="small"
                      sx={{
                        fontWeight: 700,
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}