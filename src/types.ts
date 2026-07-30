import type { Role } from "./enums";

export type User = {
  id: number;
  name: string;
  password: string;
  role: Role;
};

export type Author = { id: number; name: string };
export type Category = { id: number; name: string };
export type LoginSignupForm = {
  name: string;
  password: string;
};

export type LoginSignupFormError = {
  name: string;
  password: string;
};

export type BookForm = {
  title: string;
  category: Category;
  author: Author;
  description: string;
  // borrowerId?: number;
};
export type BookFormError = {
  title: string;
  category: string;
  author: string;
};
export type Book = {
  id: number;
  title: string;
  borrowerId: number;
  category: Category;
  description: string;
  author: Author;
};

export type BookContextType = {
  books: Book[];
  addBook: (form: BookForm) => void;
  removeBook: (id: number) => void;
  editBook: (id: number, form: BookForm) => void;
  // borrowBook: () => void;
  // returnBook: () => void;
};

export type AuthorContextType = {
  authors: Author[];
  addAuthor: (name: string) => void;
  removeAuthor: (id: number) => void;
  editAuthor: (id: number, name: string) => void;
};

export type CategoryContextType = {
  categories: Category[];
  error: string;
  addCategory: (name: string) => void;
  removeCategory: (id: number) => void;
  editCategory: (id: number, name: string) => void;
};
export type AuthContextType = {
  users: User[];
  currentUser: User | null;
  signup: (user: LoginSignupForm) => void;
  login: (user: LoginSignupForm) => User;
  logout: () => void;
};

export type Tab = {
  name: string;
  value: string;
};

export type Column<T> = {
  label: string;
  key?: keyof T;
  render?: (row: T) => React.ReactNode;
};

export type AuthorAction =
  | { type: "ADD"; payload: Author }
  | { type: "EDIT"; payload: Author }
  | { type: "DELETE"; payload: number };
