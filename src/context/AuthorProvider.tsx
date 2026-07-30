import { useReducer, useRef } from "react";
import type { AuthorContextType } from "../types";
import { AuthorContext } from "./AuthorContext";
import { authorReducer } from "../reducers/authorReducer";

export default function AuthorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authors, dispatch] = useReducer(authorReducer, []);
  const id = useRef(1);
  function addAuthor(name: string) {
    dispatch({ type: "ADD", payload: { name: name, id: id.current } });
    id.current++;
  }

  function editAuthor(id: number, name: string) {
    dispatch({ type: "EDIT", payload: { name: name, id: id } });
  }

  function removeAuthor(id: number) {
    dispatch({ type: "DELETE", payload: id });
  }
  const value: AuthorContextType = {
    authors,
    addAuthor,
    editAuthor,
    removeAuthor,
  };
  return (
    <AuthorContext.Provider value={value}>{children}</AuthorContext.Provider>
  );
}
