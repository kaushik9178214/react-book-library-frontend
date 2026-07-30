import { createContext } from "react";
import type { AuthContextType } from "../types";

export const UserContext = createContext<AuthContextType | null>(null);
