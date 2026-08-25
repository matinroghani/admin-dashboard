import { v4 as uuidv4 } from "uuid";
import { User } from "../types/auth";

const USER_KEY = "users";

export function seedUser() {
  if (typeof window === "undefined") return;
  const users = localStorage.getItem(USER_KEY);
  if (users) return;
  const defaultUsers: User[] = [
    {
      id: uuidv4(),
      fullName: "Administrator",
      displayId:"USR-1000",
      username:"initial_user",
      email: "a@gmail.com",
      password: "12345678",
      role: "admin",
      status:"active",
      phoneNumber: "09120000000",
      createdAt: new Date().toISOString(),
    },
  ];
  localStorage.setItem(USER_KEY, JSON.stringify(defaultUsers));
}
