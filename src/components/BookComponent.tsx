import type { BookForm } from "../types";

export default function BookComponent({
  bookDetails,
}: {
  bookDetails: BookForm;
}) {
  return (
    <div>
      <div className="d-flex justify-content-between">
        <h2>{bookDetails.title}</h2>
        <div>
          <div>{bookDetails.author.name}</div>
          <div>{bookDetails.category.name}</div>
        </div>
      </div>
      <br />
      <strong>Description:</strong>
      <p>{bookDetails.description}</p>
    </div>
  );
}
