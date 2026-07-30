import SearchBarComponent from "../../components/SearchBarComponent";
import TableComponent from "../../components/TableComponent";
import useAuth from "../../hooks/useAuth";
import { useBooks } from "../../hooks/useBook";

export default function UsersPage() {
  const { users, currentUser } = useAuth();
  const { books } = useBooks();

  const tableData = users
    .map((user) => {
      return {
        id: user.id,
        name: user.name,
        numberOfBooks: books.filter((book) => book.borrowerId == user.id)
          .length,
      };
    })
    .filter((user) => user.id != currentUser.id);
  return (
    <div className="d-flex flex-column gap-4">
      <h2>Users</h2>
      <SearchBarComponent />
      <TableComponent
        columns={[
          { label: "Id", key: "id" },
          { label: "Name", key: "name" },
          { label: "Books", key: "numberOfBooks" },
        ]}
        data={tableData}
      />
    </div>
  );
}
