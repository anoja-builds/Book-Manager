import React from "react";

function BookForm({
  form,
  editingId,
  loading,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <form className="book-form" onSubmit={onSubmit}>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={onChange}
        required
      />
      <input
        name="author"
        placeholder="Author"
        value={form.author}
        onChange={onChange}
        required
      />
      <input
        name="year"
        type="number"
        placeholder="Year"
        value={form.year}
        onChange={onChange}
        required
      />
      <input
        name="genre"
        placeholder="Genre"
        value={form.genre}
        onChange={onChange}
        required
      />
      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : editingId ? "Update Book" : "Add Book"}
        </button>
        {editingId && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default BookForm;
