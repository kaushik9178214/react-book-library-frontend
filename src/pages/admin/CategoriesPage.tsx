import { useState } from "react";
import CategoryFormComponent from "../../components/AuthorCategoryFormComponent";
import Button from "../../components/ButtonComponent";
import CustomModalComponent from "../../components/CustomModalComponent";
import SearchBarComponent from "../../components/SearchBarComponent";
import TableComponent from "../../components/TableComponent";
import { useBooks } from "../../hooks/useBook";
import { useCategory } from "../../hooks/useCategory";

export default function CategoriesPage() {
  const { categories, addCategory, editCategory, removeCategory } =
    useCategory();
  const { books } = useBooks();
  const [toggle, setToggle] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(-1);
  const tableData = categories.map((category) => {
    return {
      id: category.id,
      name: category.name,
      numberOfBooks: books.filter((book) => book.category.id === category.id)
        .length,
    };
  });
  function addEditCategory() {
    if (!validateCategoryName(name)) {
      return;
    }
    if (editId != -1) {
      editCategory(editId, name);
    } else {
      addCategory(name);
    }
    handleModalToggle();
  }
  function validateCategoryName(name: string): boolean {
    setError("");
    let valid = true;
    if (name.trim() == "") {
      setError("Cannot be empty");
      valid = false;
    }

    if (
      categories.some(
        (category) => category.name === name.trim() && category.id !== editId,
      )
    ) {
      setError("Category already exists");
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
    removeCategory(id);
  }
  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2>Categories</h2>
        <Button onClick={enableAdd}>Add Category</Button>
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
        title={editId != -1 ? "Edit Category" : "Add Category"}
        saveAction={addEditCategory}
        toggleModal={handleModalToggle}
      >
        <CategoryFormComponent
          name="Category"
          value={name}
          error={error}
          inputChange={onInputChange}
        />
      </CustomModalComponent>
    </div>
  );
}
