import { useRef, useState } from "react";
import { CategoryContext } from "./CategoryContext";
import { type Category, type CategoryContextType } from "../types";

export default function CategoryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState<string>("");
  const categoryId = useRef<number>(1);
  function addCategory(name: string) {
    if (!validateCategoryName(name)) {
      return;
    }
    setCategories((prev) => [...prev, { id: categoryId.current, name: name }]);
    categoryId.current++;
  }
  function editCategory(id: number, name: string) {
    if (!validateCategoryName(name)) {
      return;
    }

    setCategories(
      categories.map((category) =>
        category.id == id ? { ...category, name: name } : category,
      ),
    );
  }

  function removeCategory(id: number) {
    setCategories(categories.filter((category) => category.id != id));
  }

  function validateCategoryName(name: string) {
    setError("");
    let valid = true;
    if (name.trim() == "") {
      setError("Cannot be empty");
      valid = false;
    }
    if (categories.some((category) => category.name == name.trim())) {
      setError("Category already exists");
      valid = false;
    }
    return valid;
  }
  const value: CategoryContextType = {
    categories,
    error,
    addCategory,
    editCategory,
    removeCategory,
  };
  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
}
