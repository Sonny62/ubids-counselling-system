import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  studentId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (studentId: string, password: string) => Promise<boolean>;
  register: (userData: User & { password: string }) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("ubids_user");
    const storedAuth = localStorage.getItem("ubids_authenticated");

    if (storedUser && storedAuth === "true") {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (studentId: string, password: string): Promise<boolean> => {
    const storedUsers = localStorage.getItem("ubids_users");

    if (storedUsers) {
      const users = JSON.parse(storedUsers);
      const user = users.find(
        (u: any) =>
          (u.studentId === studentId || u.email === studentId) &&
          u.password === password
      );

      if (user) {
        const { password: _, ...userWithoutPassword } = user;
        setUser(userWithoutPassword);
        setIsAuthenticated(true);
        localStorage.setItem("ubids_user", JSON.stringify(userWithoutPassword));
        localStorage.setItem("ubids_authenticated", "true");
        return true;
      }
    }

    return false;
  };

  const register = async (userData: User & { password: string }): Promise<boolean> => {
    const storedUsers = localStorage.getItem("ubids_users");
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    const existingUser = users.find(
      (u: any) => u.studentId === userData.studentId || u.email === userData.email
    );

    if (existingUser) {
      return false;
    }

    users.push(userData);
    localStorage.setItem("ubids_users", JSON.stringify(users));

    const { password: _, ...userWithoutPassword } = userData;
    setUser(userWithoutPassword);
    setIsAuthenticated(true);
    localStorage.setItem("ubids_user", JSON.stringify(userWithoutPassword));
    localStorage.setItem("ubids_authenticated", "true");

    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("ubids_user");
    localStorage.removeItem("ubids_authenticated");
  };

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem("ubids_user", JSON.stringify(updatedUser));

      const storedUsers = localStorage.getItem("ubids_users");
      if (storedUsers) {
        const users = JSON.parse(storedUsers);
        const userIndex = users.findIndex((u: any) => u.studentId === user.studentId);
        if (userIndex !== -1) {
          users[userIndex] = { ...users[userIndex], ...userData };
          localStorage.setItem("ubids_users", JSON.stringify(users));
        }
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
