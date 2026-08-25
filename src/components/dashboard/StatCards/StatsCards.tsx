import {
  Avatar,
  Box,
  Card,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import statsData from "./data";

export default function StatsCards() {
  return (
    <Grid container spacing={3}>
      {statsData.map((item) => (
        <Grid key={item.title} size={{ xs: 12, sm: 6, xl: 3 }}>
          <Card
            elevation={0}
            sx={{
              position: "relative",
              overflow: "hidden",
              p: 3,
              height: "100%",
              border: 1,
              borderColor: "divider",
              display: "flex",
              flexDirection: "column",
              gap: 3,
              transition: "all .25s ease",

              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                right: 0,
                width: 4,
                height: "100%",
                bgcolor: "primary.main",
              },

              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: 6,
              },
            }}
          >
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Avatar
                variant="rounded"
                sx={{
                  width: 54,
                  height: 54,
                  bgcolor: "primary.50",
                  color: "primary.main",
                  borderRadius: 3,
                }}
              >
                {item.icon}
              </Avatar>

              <Chip
                label={item.badge}
                size="small"
                sx={{
                  bgcolor: "success.light",
                  color: "success.dark",
                  fontWeight: 700,
                  borderRadius: 10,
                }}
              />
            </Stack>

            <Box>
              <Typography
                sx={{
                  fontSize: ".9rem",
                  color: "text.secondary",
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  lineHeight: 1.4,
                }}
              >
                {item.value}
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  fontSize: ".85rem",
                  color: "text.disabled",
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
