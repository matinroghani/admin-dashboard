import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import AddIcon from "@mui/icons-material/Add";

export default function Orders() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        bgcolor: "#f8fafc",
        p: { xs: 2, md: 3, lg: 4 },
      }}
    >
      {/* Page Header */}
      <Stack
        sx={{
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              color: "text.primary",
              mb: 0.5,
            }}
          >
            مدیریت سفارش‌ها
          </Typography>

          <Typography variant="body2" color="text.secondary">
            مشاهده، بررسی و مدیریت سفارش‌های ثبت شده
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            borderRadius: 2,
            px: 2.5,
            py: 1.2,
            fontWeight: 700,
            boxShadow: "none",
          }}
        >
          ثبت سفارش جدید
        </Button>
      </Stack>

      {/* Statistics */}
      <Grid
        container
        spacing={2}
        sx={{
          mb: 3,
        }}
      >
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Card
            elevation={0}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  mb: 1,
                }}
              >
                کل سفارش‌ها
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                }}
              >
                ۲,۴۸۶
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: "success.main",
                  display: "block",
                  mt: 1,
                }}
              >
                ۱۲٪ افزایش نسبت به ماه گذشته
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Card
            elevation={0}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  mb: 1,
                }}
              >
                در انتظار پرداخت
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                }}
              >
                ۱۸۶
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: "warning.main",
                  display: "block",
                  mt: 1,
                }}
              >
                نیازمند بررسی
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Card
            elevation={0}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  mb: 1,
                }}
              >
                در حال پردازش
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                }}
              >
                ۳۲۴
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: "info.main",
                  display: "block",
                  mt: 1,
                }}
              >
                سفارش فعال
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Card
            elevation={0}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  mb: 1,
                }}
              >
                تکمیل شده
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                }}
              >
                ۱,۹۷۶
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: "success.main",
                  display: "block",
                  mt: 1,
                }}
              >
                عملکرد موفق
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Card
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          mb: 3,
        }}
      >
        <CardContent>
          <Stack
            sx={{
              flexDirection: { xs: "column", lg: "row" },
              gap: 2,
              alignItems: { xs: "stretch", lg: "center" },
            }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="جستجو بر اساس شماره سفارش، نام مشتری یا ایمیل..."
              slotProps={{
                input: {
                  startAdornment: (
                    <SearchIcon
                      fontSize="small"
                      sx={{ mr: 1, color: "text.secondary" }}
                    />
                  ),
                },
              }}
            />

            <TextField
              select
              size="small"
              label="وضعیت"
              slotProps={{
                select: {
                  native: true,
                },
              }}
              sx={{ minWidth: { lg: 180 } }}
            >
              <option value="">همه سفارش‌ها</option>
              <option value="pending">در انتظار</option>
              <option value="processing">در حال پردازش</option>
              <option value="completed">تکمیل شده</option>
              <option value="cancelled">لغو شده</option>
            </TextField>

            <TextField
              select
              size="small"
              label="مرتب‌سازی"
              slotProps={{
                select: {
                  native: true,
                },
              }}
              sx={{ minWidth: { lg: 180 } }}
            >
              <option value="newest">جدیدترین</option>
              <option value="oldest">قدیمی‌ترین</option>
              <option value="price-high">بیشترین مبلغ</option>
              <option value="price-low">کمترین مبلغ</option>
            </TextField>

            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              sx={{
                height: 40,
                px: 2,
                borderRadius: 2,
                whiteSpace: "nowrap",
              }}
            >
              فیلترها
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Orders List */}
      <Card
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: 0 }}>
          <Box
            sx={{
              p: 3,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                }}
              >
                لیست سفارش‌ها
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  mt: 0.5,
                }}
              >
                آخرین سفارش‌های ثبت شده در فروشگاه
              </Typography>
            </Box>

            <Chip
              label="۲,۴۸۶ سفارش"
              color="primary"
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
          </Box>

          <Divider />

          {/* Table component will be added later */}
          <Box
            sx={{
              minHeight: 320,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "text.secondary",
            }}
          >
            <Typography variant="body2">
              لیست سفارش‌ها در این بخش نمایش داده می‌شود
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
