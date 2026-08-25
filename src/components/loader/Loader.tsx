import {
  Backdrop,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

export default function Loader() {
  return (
    <Backdrop
      open
      sx={{
        zIndex: (theme) => theme.zIndex.modal + 100,
        bgcolor: "rgba(255,255,255,.82)",
        backdropFilter: "blur(6px)",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          minWidth: 280,
          px: 6,
          py: 5,
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
          boxShadow: 6,
        }}
      >
        <Stack
          spacing={2.5}
          sx={{
            alignItems: "center",
          }}
        >
          <CircularProgress size={64} thickness={4} />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            در حال بارگذاری...
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              lineHeight: 1.8,
              textAlign: "center",
            }}
          >
            لطفاً چند لحظه منتظر بمانید.
          </Typography>
        </Stack>
      </Paper>
    </Backdrop>
  );
}
