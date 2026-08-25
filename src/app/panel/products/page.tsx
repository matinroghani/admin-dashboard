import { Box, Button, Stack, Typography } from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ProductsTable from "@/src/components/products/ProductsTable/ProductsTable";
import ProductSearch from "@/src/components/products/ProductSearch/ProductSearch";
import ProductFilters from "@/src/components/products/ProductFilters/ProductFilters";
import ProductSort from "@/src/components/products/ProductSort/ProductSort";
import ProductsPagination from "@/src/components/products/ProductsPagination/ProductsPagination";

export default function Products() {
  return (
    <Box
      component="main"
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      {/* Header */}

      <Stack spacing={1}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
          }}
        >
          مدیریت محصولات
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
          }}
        >
          مدیریت، جستجو، فیلتر و مشاهده تمامی محصولات فروشگاه
        </Typography>
      </Stack>

      {/* Toolbar */}

      <Stack
        direction={{
          xs: "column",
          lg: "row",
        }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: {
            xs: "stretch",
            lg: "center",
          },
        }}
      >
        <Box
          sx={{
            flex: 1,
          }}
        >
          <ProductSearch />
        </Box>

        <Stack
          direction={{
            xs: "column",
            sm: "row",
          }}
          spacing={2}
        >
          <ProductFilters />

          <ProductSort />

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            sx={{
              height: 48,
              px: 3,
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            افزودن محصول
          </Button>
        </Stack>
      </Stack>

      {/* Table */}

       <ProductsTable />

      

      {/* Pagination */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <ProductsPagination />
      </Box>
    </Box>
  );
}
