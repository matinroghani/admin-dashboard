"use client";

import {
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography,
} from "@mui/material";

import SortRoundedIcon from "@mui/icons-material/SortRounded";

export default function ProductSort() {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          alignItems: { xs: "stretch", sm: "center" },
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{
            flexShrink: 0,
            alignItems: "center",
          }}
        >
          <SortRoundedIcon color="action" />

          <Typography variant="body2" color="text.secondary">
            مرتب‌سازی بر اساس
          </Typography>
        </Stack>

        <FormControl
          size="small"
          fullWidth
          sx={{
            maxWidth: {
              xs: "100%",
              sm: 260,
            },
          }}
        >
          <InputLabel>مرتب‌سازی</InputLabel>

          <Select defaultValue="newest" label="مرتب‌سازی">
            <MenuItem value="newest">جدیدترین</MenuItem>
            <MenuItem value="oldest">قدیمی‌ترین</MenuItem>
            <MenuItem value="price-asc">قیمت (کم به زیاد)</MenuItem>
            <MenuItem value="price-desc">قیمت (زیاد به کم)</MenuItem>
            <MenuItem value="name">نام محصول</MenuItem>
            <MenuItem value="stock">موجودی</MenuItem>
          </Select>
        </FormControl>
      </Stack>
    </Paper>
  );
}
