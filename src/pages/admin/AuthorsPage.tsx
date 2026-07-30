import { useState } from "react";
import Button from "../../components/ButtonComponent";

import TableComponent from "../../components/TableComponent";
import { useAuthor } from "../../hooks/useAuthor";
import { useBooks } from "../../hooks/useBook";
import CustomModalComponent from "../../components/CustomModalComponent";
import AuthorformComponent from "../../components/AuthorCategoryFormComponent";
import SearchBarComponent from "../../components/SearchBarComponent";

export default function AuthorsPage() {
  const { authors, addAuthor, editAuthor, removeAuthor } = useAuthor();
  const { books } = useBooks();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [toggle, setToggle] = useState(false);
  const [editId, setEditId] = useState(-1);
  const tableData = authors.map((author) => {
    return {
      id: author.id,
      name: author.name,
      numberOfBooks: books.filter((book) => book.author.id === author.id)
        .length,
    };
  });

  function addEditAuthor() {
    if (!validateAuthorName(name)) {
      return;
    }
    if (editId != -1) {
      editAuthor(editId, name);
    } else {
      addAuthor(name);
    }
    handleModalToggle();
  }
  function validateAuthorName(name: string): boolean {
    setError("");
    let valid = true;
    if (name.trim() == "") {
      setError("Cannot be empty");
      valid = false;
    }

    if (
      authors.some(
        (author) => author.name === name.trim() && author.id !== editId,
      )
    ) {
      setError("Author already exists");
      valid = false;
    }
    return valid;
  }
  function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
  }
  function handleModalToggle() {
    setToggle((prev) => !prev);
  }
  function enableEdit(id: number, name: string) {
    setEditId(id);
    setName(name);
    setError("");
    handleModalToggle();
  }
  function enableAdd() {
    setEditId(-1);
    setError("");
    setName("");
    handleModalToggle();
  }
  function handleDelete(id: number) {
    removeAuthor(id);
  }
  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2>Authors</h2>
        <Button onClick={enableAdd}>Add Author</Button>
      </div>
      <SearchBarComponent />
      <TableComponent
        columns={[
          { label: "Id", key: "id" },
          { label: "Name", key: "name" },
          { label: "Books", key: "numberOfBooks" },
          {
            label: "Actions",
            render: (row) => (
              <div className="d-flex gap-2">
                <Button onClick={() => enableEdit(row.id, row.name)}>
                  Edit
                </Button>
                <Button onClick={() => handleDelete(row.id)}>Delete</Button>
              </div>
            ),
          },
        ]}
        data={tableData}
      />
      <CustomModalComponent
        controller={toggle}
        title={editId != -1 ? "Edit author" : "Add author"}
        saveAction={addEditAuthor}
        toggleModal={handleModalToggle}
      >
        <AuthorformComponent
          name="Author"
          value={name}
          error={error}
          inputChange={onInputChange}
        />
      </CustomModalComponent>
    </div>
  );
}
