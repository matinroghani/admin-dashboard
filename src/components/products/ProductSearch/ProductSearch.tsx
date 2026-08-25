"use client";

import {
  Button,
  InputAdornment,
  Paper,
  TextField,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

export default function ProductSearch() {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 1,
        border: 1,
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        borderRadius: 3,
        transition: "0.2s",

        "&:focus-within": {
          borderColor: "primary.main",
          boxShadow: (theme) => theme.shadows[2],
        },

        flex: 1,

        "@media (max-width:768px)": {
          flexDirection: "column",
          alignItems: "stretch",
        },
      }}
    >
      <TextField
        fullWidth
        placeholder="جستجو بر اساس نام محصول، کد یا دسته‌بندی..."
        variant="outlined"
        size="small"
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon color="action" />
              </InputAdornment>
            ),
          },
        }}
      />

      <Button
        variant="contained"
        sx={{
          minWidth: 120,
          height: 40,
          whiteSpace: "nowrap",

          "@media (max-width:768px)": {
            width: "100%",
          },
        }}
      >
        جستجو
      </Button>
    </Paper>
  );
}