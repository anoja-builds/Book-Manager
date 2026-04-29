import React from "react";
import { useEffect, useState } from "react";
import { getBooks, removeBook, saveBook } from "../api/bookApi";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

const emptyForm = {
  title: "",
  author: "",
  year: "",
  genre: "",
};

function Home() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadBooks = async () => {
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const bookData = {
      ...form,
      year: Number(form.year),
    };

    try {
      await saveBook(bookData, editingId);
      setMessage(editingId ? "Book updated successfully" : "Book added successfully");
      resetForm();
      loadBooks();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (book) => {
    setEditingId(book._id);
    setForm({
      title: book.title,
      author: book.author,
      year: book.year,
      genre: book.genre,
    });
    setMessage("");
  };

  const deleteBook = async (id) => {
    try {
      await removeBook(id);
      setMessage("Book deleted successfully");
      loadBooks();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <main className="app">
      <section className="panel">
        <div className="header">
          <div>
            <p className="eyebrow">Tiny MERN CRUD</p>
            <h1>Book Manager</h1>
          </div>
          <span>{books.length} books</span>
        </div>

        <BookForm
          form={form}
          editingId={editingId}
          loading={loading}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={resetForm}
        />

        {message && <p className="message">{message}</p>}
      </section>

      <section className="book-list">
        <BookList books={books} onEdit={startEdit} onDelete={deleteBook} />
      </section>
    </main>
  );
}

export default Home;
