import { MDBTextArea } from "mdb-react-ui-kit";
import DropdownComponent from "./DropDownComponent";
import InputComponent from "./InputComponent";
import type { Author, BookForm, BookFormError, Category } from "../types";

export default function BookFormComponent({
  authorList,
  categoryList,
  errors,
  form,
  handleChange,
}: {
  authorList: Author[];
  categoryList: Category[];
  form: BookForm;
  errors: BookFormError;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => void;
}) {
  return (
    <div className="d-flex flex-column gap-1">
      <InputComponent
        name="title"
        label="Title"
        value={form.title}
        onChange={handleChange}
      />
      <div className="text-danger">{errors.title}</div>
      <DropdownComponent
        name="author"
        options={authorList}
        value={form.author.id}
        handleChange={handleChange}
      />
      <div className="text-danger">{errors.author}</div>
      <DropdownComponent
        name="category"
        options={categoryList}
        handleChange={handleChange}
        value={form.category.id}
      />
      <div className="text-danger">{errors.category}</div>
      <MDBTextArea
        name="description"
        label="Description"
        value={form.description}
        onChange={handleChange}
      />
    </div>
  );
}
