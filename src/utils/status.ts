import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import BlockRoundedIcon from "@mui/icons-material/BlockRounded";
import PauseCircleRoundedIcon from "@mui/icons-material/PauseCircleRounded";
import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";

export const statusConfig = {
  active: {
    label: "فعال",
    color: "success",
    icon: CheckCircleRoundedIcon,
  },

  inactive: {
    label: "غیرفعال",
    color: "default",
    icon: PauseCircleRoundedIcon,
  },

  blocked: {
    label: "مسدود",
    color: "error",
    icon: BlockRoundedIcon,
  },

  pending: {
    label: "در انتظار تأیید",
    color: "warning",
    icon: HourglassTopRoundedIcon,
  },
} as const;
