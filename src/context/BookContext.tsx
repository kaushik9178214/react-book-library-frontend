import { createContext } from "react";
import { type BookContextType } from "../types";

export const BookContext = createContext<BookContextType | null>(null);
