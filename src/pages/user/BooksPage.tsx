import { useLocation } from "react-router-dom";
import CustomcardComponent from "../../components/CustomCardComponent";
import { useBooks } from "../../hooks/useBook";
import { MDBCol, MDBRow } from "mdb-react-ui-kit";

export default function BooksPage() {
  const { books } = useBooks();
  const location = useLocation();
  return (
    <div className="d-flex flex-column">
      <h2>
        {location.pathname.endsWith("books") ? "My Books" : "Browse Books"}
      </h2>
      <MDBRow>
        {books.map((book) => (
          <MDBCol size={4}>
            <CustomcardComponent
              imageSrc="/src/assets/4735.jpg"
              key={book.id}
              title={book.title}
            >
              {
                <div>
                  <div>{book.author.name}</div>
                  <div>{book.category.name}</div>
                  <div>
                    {book.borrowerId == -1 ? "Available" : "Unavailable"}
                  </div>
                  <div>{book.description}</div>
                </div>
              }
            </CustomcardComponent>
          </MDBCol>
        ))}
      </MDBRow>
    </div>
  );
}
