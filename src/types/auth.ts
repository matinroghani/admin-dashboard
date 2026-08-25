export type UserStatus = "active" | "inactive" | "blocked" | "pending";

export type UserRole = "admin" | "editor" | "user";

export interface User {
  id: string;
  displayId: string;
  fullName: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  phoneNumber?: string;
  createdAt: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  phoneNumber:string
  fullname:string
}
