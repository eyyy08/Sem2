import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import Editor from "react-simple-wysiwyg";

function EditNote() {
  let { id } = useParams();
  let navigate = useNavigate();

  const notes = [
    { id: "1", title: "Which theme should we pick?", category: "Ideas", content: "Light or dark theme?" },
    { id: "2", title: "Project making week", category: "Personal", content: "Plan the project week" },
    { id: "3", title: "Assignment Sheets", category: "Work", content: "Remember to do the assignment sheets" },
  ];

  const isNew = id === "new";
  const note = notes.filter((n) => n.id === id)[0];

  const [title, setTitle] = useState(note ? note.title : "");
  const [category, setCategory] = useState(note ? note.category : "Personal");
  const [content, setContent] = useState(note ? note.content : "");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ title, category, content });
    navigate("/");
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="mx-auto" style={{ maxWidth: "800px" }}>
      <h1 className="mb-4">{isNew ? "Add Note" : "Edit Note"}</h1>

      <div className="card shadow-sm">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="title" className="form-label small text-muted">Title</label>
              <input
                type="text"
                id="title"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="category" className="form-label small text-muted">Category</label>
              <select
                id="category"
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Personal</option>
                <option>Work</option>
                <option>Ideas</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="form-label">Content</label>
              <Editor
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{ minHeight: "300px" }}
              />
            </div>

            <div className="d-flex justify-content-end gap-2">
              <button type="submit" className="btn btn-primary">
                {isNew ? "ADD NOTE" : "SAVE CHANGES"}
              </button>
              <button type="button" className="btn btn-outline-primary" onClick={handleCancel}>
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditNote;