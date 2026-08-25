"use client";

import { Button, Chip, InputAdornment, Stack, TextField } from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

interface UserSearchProps {
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
    count: number;
}

export default function UserSearch({ search, setSearch, count }: UserSearchProps) {
  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={1}>
        <TextField
          fullWidth
          placeholder="جستجو بر اساس نام، ایمیل، شماره تماس یا شناسه کاربر..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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
          variant="outlined"
          onClick={() => setSearch("")}
          startIcon={<SearchRoundedIcon />}
          sx={{
            minWidth: {
              xs: "100%",
              md: 130,
            },
            height: 56,
          }}
        >
          پاک کردن
        </Button>
      </Stack>

      <Stack
        direction="row"
        sx={{
          justifyContent: "flex-end",
        }}
      >
        <Chip label={`${count} کاربر یافت شد`} color="primary" variant="outlined" />
      </Stack>
    </Stack>
  );
}
