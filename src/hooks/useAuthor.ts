import { useContext } from "react";
import { AuthorContext } from "../context/AuthorContext";

export function useAuthor() {
  const context = useContext(AuthorContext);
  if (!context) {
    throw new Error("useAuthor must be used inside AuthorProvider");
  }
  return context;
}
