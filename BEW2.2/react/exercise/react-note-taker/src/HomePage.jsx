import { useState } from "react";
import { Link } from "react-router";

function HomePage() {
  const [notes, setNotes] = useState([
    { id: "1", title: "Which theme should we pick?", category: "Ideas", updatedAt: "Jul 20, 2025 6:58 PM" },
    { id: "2", title: "Project making week", category: "Personal", updatedAt: "Jul 20, 2025 6:58 PM" },
    { id: "3", title: "Assignment Sheets", category: "Work", updatedAt: "Jul 20, 2025 6:57 PM" },
  ]);

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div>
      {/* Title + dropdowns */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>All Notes ({notes.length})</h1>

        <div className="d-flex gap-3">
          <div>
            <label className="form-label small text-muted mb-0">Category</label>
            <select className="form-select">
              <option>All Categories</option>
              <option>Personal</option>
              <option>Work</option>
              <option>Ideas</option>
            </select>
          </div>
          <div>
            <label className="form-label small text-muted mb-0">Sort By</label>
            <select className="form-select">
              <option>Last Updated</option>
              <option>Title</option>
            </select>
          </div>
        </div>
      </div>

      {/* Note cards */}
      {notes.length > 0 ? (
        <div className="d-flex flex-wrap gap-4">
          {notes.map((note) => (
            <div key={note.id} className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{note.title}</h5>
                <span className="badge rounded-pill text-bg-light border">{note.category}</span>
                <p className="small text-muted mt-3 mb-2">{note.updatedAt}</p>

                <Link to={`/n/${note.id}`} className="btn btn-sm btn-link text-decoration-none">
                  <i className="bi bi-pencil-fill"></i> EDIT
                </Link>
                <button
                  className="btn btn-sm btn-link text-danger text-decoration-none"
                  onClick={() => deleteNote(note.id)}
                >
                  <i className="bi bi-trash-fill"></i> DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted">No notes yet.</p>
      )}

      {/* Round + button at bottom right */}
      <Link
        to="/n/new"
        className="btn btn-primary rounded-circle shadow position-fixed bottom-0 end-0 m-4 d-flex align-items-center justify-content-center"
        style={{ width: "56px", height: "56px", fontSize: "24px" }}
      >
        <i className="bi bi-plus-lg"></i>
      </Link>
    </div>
  );
}

export default HomePage;