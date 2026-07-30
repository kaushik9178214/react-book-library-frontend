import { useState } from "react";
import Button from "../../components/ButtonComponent";
import SearchBarComponent from "../../components/SearchBarComponent";
import TableComponent from "../../components/TableComponent";
import useAuth from "../../hooks/useAuth";
import { useBooks } from "../../hooks/useBook";
import type { BookForm, BookFormError } from "../../types";
import CustomModalComponent from "../../components/CustomModalComponent";
import BookFormComponent from "../../components/BookFormComponent";
import { useAuthor } from "../../hooks/useAuthor";
import { useCategory } from "../../hooks/useCategory";
import BookComponent from "../../components/BookComponent";

export default function BooksPage() {
  const { books, addBook, editBook, removeBook } = useBooks();
  const { users } = useAuth();
  const { authors } = useAuthor();
  const { categories } = useCategory();
  const [bookForm, setForm] = useState<BookForm>({
    title: "",
    author: { id: 0, name: "" },
    category: { id: 0, name: "" },
    description: "",
  });
  const [bookFormError, setError] = useState<BookFormError>({
    title: "",
    author: "",
    category: "",
  });
  // const [toggle, setToggle] = useState(false);
  const [editId, setEditId] = useState(-1);
  const [modalMode, setMode] = useState("");
  const tableData = books.map((book) => {
    return {
      id: book.id,
      name: book.title,
      description: book.description,
      author: book.author.name,
      borrower: users.find((user) => user.id == book.borrowerId) ?? "None",
      category: book.category.name,
    };
  });

  function enableAdd() {
    setMode("add");
    setEditId(-1);
    resetForm();
    // handleModal();
  }

  function enableEdit(bookId: number) {
    setMode("edit");
    const book = books.find((book) => book.id == bookId);
    setForm((prev) => ({
      ...prev,
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description,
    }));
    setEditId(book.id);
    // handleModal();
  }

  function handleAddEditBook() {
    if (!validateForm()) {
      return;
    }
    if (editId != -1) {
      editBook(editId, bookForm);
    } else {
      addBook(bookForm);
    }

    // handleModal();
    setMode("");
    setForm({
      title: "",
      author: { id: 0, name: "" },
      category: { id: 0, name: "" },
      description: "",
    });
  }

  function handleDelete(id: number) {
    removeBook(id);
  }
  // function handleModal() {
  //   setToggle((prev) => !prev);
  //   setError({
  //     title: "",
  //     author: "",
  //     category: "",
  //   });
  // }

  function validateForm() {
    setError({ title: "", author: "", category: "" });
    let valid = true;
    if (bookForm.title == "") {
      setError((prev) => ({ ...prev, title: "Cannot be empty" }));
      valid = false;
    }
    if (
      editId != -1 &&
      books.some(
        (book) => book.title == bookForm.title.trim() && book.id != editId,
      )
    ) {
      setError((prev) => ({ ...prev, title: "Book already exists" }));
      valid = false;
    }
    if (bookForm.author.id == 0) {
      setError((prev) => ({ ...prev, author: "Please select author" }));
      valid = false;
    }
    if (bookForm.category.id == 0) {
      setError((prev) => ({ ...prev, category: "Please select category" }));
      valid = false;
    }
    return valid;
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "author"
          ? authors.find((author) => author.id == Number(value))
          : name == "category"
            ? categories.find((category) => category.id == Number(value))
            : value,
    }));
  }
  function resetForm() {
    setForm({
      title: "",
      author: { id: 0, name: "" },
      category: { id: 0, name: "" },
      description: "",
    });
    setError({
      title: "",
      author: "",
      category: "",
    });
  }

  function closeModal() {
    setMode("");
  }

  function enableView(bookId: number) {
    const book = books.find((book) => book.id == bookId);
    setForm((prev) => ({
      ...prev,
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description,
    }));
    setMode("view");
  }
  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2>Books</h2>
        <Button onClick={enableAdd}>Add Book</Button>
      </div>
      <SearchBarComponent />
      <TableComponent
        columns={[
          { label: "Id", key: "id" },
          { label: "Title", key: "name" },
          { label: "Category", key: "category" },
          { label: "Author", key: "author" },
          { label: "Borrower", key: "borrower" },
          // { label: "Description", key: "description" },
          {
            label: "Actions",
            render: (book) => (
              <div className="d-flex gap-3">
                <Button onClick={() => enableView(book.id)}>View</Button>
                <Button onClick={() => enableEdit(book.id)}>Edit</Button>
                <Button onClick={() => handleDelete(book.id)}>Delete</Button>
              </div>
            ),
          },
        ]}
        data={tableData}
      />
      <CustomModalComponent
        controller={modalMode != ""}
        disableFooter={modalMode == "view" ? true : false}
        toggleModal={closeModal}
        title={
          modalMode == "add"
            ? "Add Book"
            : modalMode == "edit"
              ? "Edit Book"
              : ""
        }
        saveAction={handleAddEditBook}
      >
        {modalMode == "view" ? (
          <BookComponent bookDetails={bookForm} />
        ) : (
          <BookFormComponent
            authorList={authors}
            categoryList={categories}
            handleChange={handleChange}
            errors={bookFormError}
            form={bookForm}
          />
        )}
      </CustomModalComponent>
    </div>
  );
}
