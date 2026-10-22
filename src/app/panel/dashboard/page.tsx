import NewUsers from "@/src/components/dashboard/NewUsers/NewUsers";
import RecentActivities from "@/src/components/dashboard/RecentActivities/RecentActivities";
import RecentOrders from "@/src/components/dashboard/RecentOrders/RecentOrders";
import SalesChart from "@/src/components/dashboard/SlaesChart/SalesChart";
import StatsCards from "@/src/components/dashboard/StatCards/StatsCards";
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import Orders from "../order/page";

export default function Dashboard() {
  return (
    <Container
      maxWidth="xl"
      disableGutters
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        py: 3, 
        px: { xs: 2, sm: 3, md: 4 }, 
      }}
    >
      {/* Header */}
      <Stack
        component="section"
        direction={{ xs: "column", md: "row" }}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
        }}
        spacing={3}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "text.primary",
            }}
          >
            داشبورد
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "text.secondary",
            }}
          >
            نمای کلی از وضعیت سیستم و آخرین اطلاعات
          </Typography>
        </Box>
      </Stack>

      {/* StatsCards */}

      <StatsCards/>

      {/* Chart & Users */}
      <Grid container spacing={3} component="section">
        <Grid size={{ xs: 12, lg: 8 }}>
          <Box sx={{ minWidth: 0 }}>
             <SalesChart />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Box sx={{ minWidth: 0 }}>
            <NewUsers />
          </Box>
        </Grid>
      </Grid>

      {/* Orders & Activities */}
      <Grid container spacing={3} component="section">
        <Grid size={{ xs: 12, lg: 8 }}>
          <Box sx={{ minWidth: 0 }}>
            <RecentOrders />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Box sx={{ minWidth: 0 }}>
            <RecentActivities />
          </Box>
        </Grid>
      </Grid>

      <Orders/>
    </Container>
  );
}