import { useState } from "react";

function CategoriesPage() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Personal" },
    { id: 2, name: "Work" },
    { id: 3, name: "Ideas" },
  ]);
  const [newCategory, setNewCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newCategory) return;

    setCategories([...categories, { id: Date.now(), name: newCategory }]);
    setNewCategory("");
  };

  const deleteCategory = (id) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  return (
    <div className="mx-auto" style={{ maxWidth: "800px" }}>
      <h1 className="mb-4">Manage Categories</h1>

      {/* Add new category */}
      <div className="card shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="card-title mb-3">Add New Category</h5>
          <form className="d-flex gap-2" onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control"
              placeholder="Category Name"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">ADD</button>
          </form>
        </div>
      </div>

      {/* Existing categories */}
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h5 className="card-title mb-3">Existing Categories ({categories.length})</h5>
          <ul className="list-group list-group-flush">
            {categories.map((c) => (
              <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
                {c.name}
                <div>
                  <button className="btn btn-sm text-secondary">
                    <i className="bi bi-pencil-fill"></i>
                  </button>
                  <button className="btn btn-sm text-secondary" onClick={() => deleteCategory(c.id)}>
                    <i className="bi bi-trash-fill"></i>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CategoriesPage;