import React, { useState } from "react";
import { FolderTree, Plus, X } from "lucide-react";
import "./SubcategoryManagement.css";

const CATEGORY_OPTIONS = [
  "Electronics",
  "Groceries",
  "Apparel",
  "Home & Kitchen",
  "Personal Care",
];

export default function SubcategoryManagement() {
  const [subcategories, setSubcategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [subcategoryName, setSubcategoryName] = useState("");
  const [error, setError] = useState("");

  const openModal = () => {
    setCategory(CATEGORY_OPTIONS[0] || "");
    setSubcategoryName("");
    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setError("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    const trimmedName = subcategoryName.trim();
    if (!category) {
      setError("Please select a category.");
      return;
    }
    if (!trimmedName) {
      setError("Please enter a subcategory name.");
      return;
    }

    setSubcategories((prev) => [
      ...prev,
      {
        id: `SUB-${Date.now()}`,
        category,
        name: trimmedName,
        status: "Active",
      },
    ]);
    closeModal();
  };

  const handleDelete = (id) => {
    setSubcategories((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="subcat-page">
      <div className="subcat-header">
        <div>
          <h1 className="subcat-title">Subcategory Management</h1>
          <p className="subcat-subtitle">Manage your subcategories</p>
        </div>

        <button type="button" className="subcat-primary-btn" onClick={openModal}>
          <Plus size={16} />
          <span>Add Subcategory</span>
        </button>
      </div>

      <div className="subcat-card">
        <table className="subcat-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Subcategory Name</th>
              <th>Status</th>
              <th className="subcat-align-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subcategories.length === 0 ? (
              <tr>
                <td colSpan={4}>
                  <div className="subcat-empty">
                    <FolderTree size={36} className="subcat-empty-icon" />
                    <div className="subcat-empty-title">No subcategories found</div>
                    <div className="subcat-empty-sub">
                      Click Add Subcategory to create your first subcategory.
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              subcategories.map((row) => (
                <tr key={row.id}>
                  <td>{row.category}</td>
                  <td className="subcat-strong">{row.name}</td>
                  <td>
                    <span className="subcat-badge">{row.status}</span>
                  </td>
                  <td className="subcat-align-right">
                    <button
                      type="button"
                      className="subcat-delete-btn"
                      onClick={() => handleDelete(row.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div
          className="subcat-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-subcat-title"
          onClick={closeModal}
        >
          <div className="subcat-modal" onClick={(e) => e.stopPropagation()}>
            <div className="subcat-modal-header">
              <div>
                <h2 id="add-subcat-title" className="subcat-modal-title">
                  Add Subcategory
                </h2>
                <p className="subcat-modal-sub">
                  Enter subcategory details below.
                </p>
              </div>
              <button
                type="button"
                className="subcat-close-btn"
                aria-label="Close modal"
                onClick={closeModal}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="subcat-form-grid">
                <div className="subcat-field">
                  <label htmlFor="subcat-category">Category</label>
                  <select
                    id="subcat-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="subcat-control"
                  >
                    <option value="">Select category</option>
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="subcat-field">
                  <label htmlFor="subcat-name">Subcategory Name</label>
                  <input
                    id="subcat-name"
                    type="text"
                    value={subcategoryName}
                    onChange={(e) => setSubcategoryName(e.target.value)}
                    placeholder="Enter subcategory name"
                    className="subcat-control"
                  />
                </div>
              </div>

              {error && <p className="subcat-error">{error}</p>}

              <div className="subcat-modal-actions">
                <button
                  type="button"
                  className="subcat-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="subcat-save-btn">
                  Save Subcategory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
