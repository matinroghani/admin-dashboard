import { v4 as uuid } from "uuid";
import { RegisterRequest, User } from "../types/auth";
import { StorageKeys } from "../utils/storageKeys";

class AuthService {
  private getUsers(): User[] {
    const data = JSON.parse(localStorage.getItem(StorageKeys.USERS) ?? "[]");
    return Array.isArray(data) ? data : [];
  }

  private saveUsers(users: User[]) {
    localStorage.setItem(StorageKeys.USERS, JSON.stringify(users));
  }

  private setCurrentUser(user: User) {
    localStorage.setItem(StorageKeys.CURRENT_USER, JSON.stringify(user));
  }

  private getNextUserCode(): string {
    const current = Number(
      localStorage.getItem(StorageKeys.USER_COUNTER) ?? "1000",
    );

    const next = current + 1;

    localStorage.setItem(StorageKeys.USER_COUNTER, String(next));

    return `USR-${next}`;
  }

  public getAllUsers(): User[] {
    return this.getUsers();
  }

  register(data: RegisterRequest): User {
    const users = this.getUsers();

    const exists = users.find(
      (user) => user.email === data.email || user.username === data.username,
    );

    if (exists) {
      throw new Error("ایمیل یا نام کاربری قبلاً ثبت شده است.");
    }

    const newUser: User = {
      id: uuid(),
      displayId: this.getNextUserCode(),

      fullName: data.fullname,
      username: data.username,
      email: data.email,
      phoneNumber: data.phoneNumber,

      password: data.password,

      role: "user",
      status: "active",

      createdAt: new Date().toISOString(),
    };

    users.push(newUser);

    this.saveUsers(users);

    this.setCurrentUser(newUser);

    return newUser;
  }

  login(email: string, password: string): User {
    const users = this.getUsers();

    const user = users.find(
      (user) => user.email === email && user.password === password,
    );

    if (!user) {
      throw new Error("ایمیل یا رمز عبور اشتباه است.");
    }

    this.setCurrentUser(user);

    return user;
  }

  logout() {
    localStorage.removeItem(StorageKeys.CURRENT_USER);
  }

  getCurrentUser(): User | null {
    return JSON.parse(localStorage.getItem(StorageKeys.CURRENT_USER) ?? "null");
  }
}

const authService = new AuthService();

export default authService;
