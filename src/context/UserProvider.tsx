import { useRef, useState } from "react";
import type { AuthContextType, LoginSignupForm, User } from "../types";
import { UserContext } from "./UserContext";

export default function UserProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [users, setUsers] = useState<User[]>([
    { id: 0, name: "Admin", password: "12345678", role: "ADMIN" },
  ]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const id = useRef<number>(1);
  const signup = (user: LoginSignupForm): void => {
    const currentUser: User = {
      name: user.name,
      password: user.password,
      id: id.current,
      role: "USER",
    };
    setUsers((prev) => [...prev, currentUser]);
    id.current++;
    setCurrentUser(currentUser);
  };
  function login(user: LoginSignupForm): User | null {
    const foundUser = users.find(
      (u) => u.name == user.name && u.password == user.password,
    );
    if (foundUser) {
      setCurrentUser(foundUser);
      return foundUser;
    }
    return null;
  }
  const logout = (): void => {
    setCurrentUser(null);
  };
  const value: AuthContextType = {
    users,
    currentUser,
    signup,
    login,
    logout,
  };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
