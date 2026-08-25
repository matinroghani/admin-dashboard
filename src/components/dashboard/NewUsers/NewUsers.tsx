import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";

const users = [
  {
    name: "علی رضایی",
    email: "ali@example.com",
  },
  {
    name: "مریم احمدی",
    email: "maryam@example.com",
  },
  {
    name: "محمد کریمی",
    email: "mohammad@example.com",
  },
  {
    name: "نگار محمدی",
    email: "negar@example.com",
  },
  {
    name: "رضا حسینی",
    email: "reza@example.com",
  },
];

export default function NewUsers() {
  return (
    <Card
      elevation={0}
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: "16px",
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
            کاربران جدید
          </Typography>
        }
        subheader="آخرین اعضای ثبت‌نام شده"
        action={
          <Button
            variant="outlined"
            endIcon={<VisibilityRoundedIcon />}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
            }}
          >
            مشاهده همه
          </Button>
        }
      />

      <Divider />

      <CardContent
        sx={{
          p: 0,
        }}
      >
        <List disablePadding>
          {users.map((user, index) => (
            <ListItem
              key={user.email}
              divider={index !== users.length - 1}
              sx={{
                px: 3,
                py: 2,
                transition: ".2s",

                "&:hover": {
                  bgcolor: "grey.50",
                  transform: "translateX(-4px)",
                },
              }}
            >
              <ListItemAvatar>
                <Avatar
                  sx={{
                    width: 52,
                    height: 52,
                    background:
                      "linear-gradient(135deg,#2563eb,#60a5fa)",
                    fontWeight: 700,
                  }}
                >
                  {user.name[0]}
                </Avatar>
              </ListItemAvatar>

              <ListItemText
                primary={
                  <Typography
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {user.name}
                  </Typography>
                }
                secondary={user.email}
                sx={{
                  mr: 1,
                }}
              />

              <Box>
                <Chip
                  label="جدید"
                  color="success"
                  size="small"
                  sx={{
                    fontWeight: 700,
                  }}
                />
              </Box>
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}