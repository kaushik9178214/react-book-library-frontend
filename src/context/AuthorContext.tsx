import { createContext } from "react";
import type { AuthorContextType } from "../types";

export const AuthorContext = createContext<AuthorContextType | null>(null);
