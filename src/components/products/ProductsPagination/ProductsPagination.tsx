"use client";

import { Pagination, Paper, Stack, Typography } from "@mui/material";

export default function ProductsPagination() {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",

          alignItems: "center",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          نمایش <strong>۱</strong> تا <strong>۱۰</strong> از <strong>۲۴</strong>{" "}
          محصول
        </Typography>

        <Pagination
          count={10}
          page={1}
          color="primary"
          shape="rounded"
          siblingCount={1}
          boundaryCount={1}
        />
      </Stack>
    </Paper>
  );
}
