import { useRef, useState } from "react";
import type { Book, BookContextType, BookForm } from "../types";

import { BookContext } from "./BookContext";

export default function BookProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [books, setBooks] = useState<Book[]>([]);

  const bookId = useRef<number>(1);

  function addBook(form: BookForm) {
    setBooks([
      ...books,
      {
        id: bookId.current,
        title: form.title,
        category: form.category,
        author: form.author,
        description: form.description,
        borrowerId: -1,
      },
    ]);
    bookId.current++;
  }
  function editBook(bookId: number, form: BookForm) {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id == bookId
          ? {
              ...book,
              title: form.title,
              author: form.author,
              description: form.description,
              category: form.category,
              // borrowerId: form.borrowerId,
            }
          : book,
      ),
    );
  }

  function removeBook(id: number) {
    setBooks(books.filter((book) => book.id != id));
  }

  const value: BookContextType = {
    books,
    addBook,
    editBook,
    removeBook,
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
}
