import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

const months = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور"];

const yAxis = [100, 80, 60, 40, 20, 0];

export default function SalesChart() {
  return (
    <Card
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: "16px",
        height: "100%",
      }}
    >
      <CardHeader
        title={
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            نمودار فروش
          </Typography>
        }
        subheader="میزان فروش شش ماه اخیر"
        action={
          <Button
            variant="outlined"
            endIcon={<KeyboardArrowDownRoundedIcon />}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
            }}
          >
            این ماه
          </Button>
        }
      />

      <Divider />

      <CardContent>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            height: 340,
          }}
        >
          {/* محور عمودی */}
          <Stack
            sx={{
              justifyContent: "space-between",
              color: "text.secondary",
              fontSize: ".8rem",
              minWidth: 32,
            }}
          >
            {yAxis.map((item) => (
              <Typography key={item} variant="caption" color="text.secondary">
                {item}
              </Typography>
            ))}
          </Stack>

          {/* Placeholder Chart */}
          <Box
            sx={{
              flex: 1,
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* خطوط افقی */}
            <Stack
              sx={{
                justifyContent: "space-between",
                flex: 1,
              }}
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <Divider
                  key={index}
                  sx={{
                    borderStyle: "dashed",
                  }}
                />
              ))}
            </Stack>

            {/* Placeholder */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                pointerEvents: "none",
              }}
            >
              <Typography
                sx={{
                  color: "text.disabled",
                  fontWeight: 600,
                  letterSpacing: 1,
                }}
              >
                Sales Chart Placeholder
              </Typography>
            </Box>

            {/* ماه‌ها */}
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                mt: 3,
              }}
            >
              {months.map((month) => (
                <Typography key={month} variant="body2" color="text.secondary">
                  {month}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
