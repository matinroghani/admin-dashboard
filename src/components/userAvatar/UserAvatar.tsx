import { Avatar, AvatarProps } from "@mui/material";
import defaultAvatar from "../../assets/images/avatar_image.png";

type UserAvatarProps = AvatarProps & {
  src?: string | null;
  alt?: string;
};

export default function UserAvatar({
  src,
  alt,
  sx,
  ...props
}: UserAvatarProps) {
  return (
    <Avatar
      src={src || defaultAvatar.src}
      alt={alt || "آواتار کاربر"}
      sx={{
        ...sx,
      }}
      {...props}
    />
  );
}
