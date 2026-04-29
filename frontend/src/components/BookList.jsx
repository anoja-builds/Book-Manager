import React from "react";

function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return <p className="empty">No books yet. Add your first book above.</p>;
  }

  return (
    <>
      {books.map((book) => (
        <article className="book-card" key={book._id}>
          <div>
            <h2>{book.title}</h2>
            <p>{book.author}</p>
            <span>
              {book.year} - {book.genre}
            </span>
          </div>
          <div className="card-actions">
            <button type="button" onClick={() => onEdit(book)}>
              Edit
            </button>
            <button type="button" className="danger" onClick={() => onDelete(book._id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </>
  );
}

export default BookList;
