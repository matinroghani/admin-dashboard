import {
  Avatar,
  Box,
  Card,
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import { products } from "@/src/data/pruductsTable";

export default function ProductsTable() {
  return (
    <Card
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        overflow: "hidden",
      }}
    >
      <Stack
        direction="row"
        sx={{
          p: 3,
          borderBottom: 1,
          borderColor: "divider",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            لیست محصولات
          </Typography>

          <Typography
            sx={{
              mt: 0.5,
              color: "text.secondary",
              fontSize: ".9rem",
            }}
          >
            تمامی محصولات ثبت شده در فروشگاه
          </Typography>
        </Box>

        <Chip label="۲۴ محصول" color="primary" variant="filled" />
      </Stack>

      <TableContainer component={Paper} elevation={0}>
        <Table sx={{ minWidth: 1100 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "grey.50",
              }}
            >
              {[
                "محصول",
                "دسته‌بندی",
                "قیمت",
                "موجودی",
                "وضعیت",
                "تاریخ ثبت",
                "عملیات",
              ].map((item) => (
                <TableCell
                  key={item}
                  sx={{
                    fontWeight: 700,
                    color: "text.secondary",
                    fontSize: ".9rem",
                  }}
                >
                  {item}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((product) => {
                const Icon = product.icon
              return (
                <TableRow
                  hover
                  key={product.code}
                  sx={{
                    transition: ".2s",

                    "&:hover": {
                      bgcolor: "primary.50",
                    },
                  }}
                >
                  <TableCell>
                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{
                        alignItems: "center",
                      }}
                    >
                      <Avatar
                        variant="rounded"
                        sx={{
                          width: 56,
                          height: 56,
                          bgcolor: "primary.50",
                          color: "primary.main",
                        }}
                      >
                        <Icon/>
                      </Avatar>

                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 600,
                          }}
                        >
                          {product.name}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: ".8rem",
                            color: "text.secondary",
                          }}
                        >
                          {product.code}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>

                  <TableCell>{product.category}</TableCell>

                  <TableCell>{product.price}</TableCell>

                  <TableCell>{product.stock}</TableCell>

                  <TableCell>
                    <Chip
                      label={product.status}
                      color={product.color as any}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>

                  <TableCell>{product.date}</TableCell>

                  <TableCell>
                    <Stack direction="row" spacing={1}>
                      <IconButton size="small">
                        <VisibilityRoundedIcon fontSize="small" />
                      </IconButton>

                      <IconButton size="small">
                        <EditRoundedIcon fontSize="small" />
                      </IconButton>

                      <IconButton size="small" color="error">
                        <DeleteOutlineRoundedIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}
