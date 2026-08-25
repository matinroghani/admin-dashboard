import { Button, MenuItem, Paper, Stack, TextField } from "@mui/material";

import FilterAltRoundedIcon from "@mui/icons-material/FilterAltRounded";

export default function ProductFilters() {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 1,
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={1.5}
        sx={{
          alignItems: "center",
        }}
      >
        <FilterAltRoundedIcon color="action" />

        <TextField
          select
          size="small"
          label="دسته‌بندی"
          defaultValue=""
          sx={{
            minWidth: {
              xs: "100%",
              md: 180,
            },
          }}
        >
          <MenuItem value="">همه</MenuItem>
          <MenuItem value="digital">دیجیتال</MenuItem>
          <MenuItem value="computer">کامپیوتر</MenuItem>
          <MenuItem value="accessories">لوازم جانبی</MenuItem>
          <MenuItem value="monitor">نمایشگر</MenuItem>
        </TextField>

        <TextField
          select
          size="small"
          label="وضعیت"
          defaultValue=""
          sx={{
            minWidth: {
              xs: "100%",
              md: 180,
            },
          }}
        >
          <MenuItem value="">همه</MenuItem>
          <MenuItem value="available">موجود</MenuItem>
          <MenuItem value="limited">موجودی محدود</MenuItem>
          <MenuItem value="unavailable">ناموجود</MenuItem>
        </TextField>

        <Button
          variant="contained"
          sx={{
            whiteSpace: "nowrap",
            height: 40,
            px: 3,
            width: {
              xs: "100%",
              md: "auto",
            },
          }}
        >
          اعمال فیلتر
        </Button>
      </Stack>
    </Paper>
  );
}
