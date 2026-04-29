const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/books";
const API_URL = API_BASE_URL.endsWith("/api/books")
  ? API_BASE_URL
  : `${API_BASE_URL.replace(/\/$/, "")}/api/books`;

const handleResponse = async (response, fallbackMessage) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || fallbackMessage);
  }

  return data;
};

export const getBooks = async () => {
  const response = await fetch(API_URL);
  return handleResponse(response, "Failed to load books");
};

export const saveBook = async (book, editingId) => {
  const response = await fetch(editingId ? `${API_URL}/${editingId}` : API_URL, {
    method: editingId ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });

  return handleResponse(response, "Failed to save book");
};

export const removeBook = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return handleResponse(response, "Failed to delete book");
};
