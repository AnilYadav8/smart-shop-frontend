import { useCallback, useEffect, useRef, useState, memo } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  FolderTree,
  MoreVertical,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";

import "./SubcategoryManagement.css";

const SUBCATEGORY_KEY = "smartshop_subcategories";
const CATEGORY_KEY = "smartshop_categories";
const MENU_WIDTH = 144;
const MENU_HEIGHT = 90;
const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];
const FALLBACK_CATEGORIES = [
  "Electronics",
  "Groceries",
  "Apparel",
  "Home & Kitchen",
  "Personal Care",
];

function readList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function getCategoryOptions() {
  const stored = readList(CATEGORY_KEY)
    .map((item) => item?.name)
    .filter(Boolean);
  return stored.length > 0 ? stored : FALLBACK_CATEGORIES;
}

const SubcategoryRow = memo(function SubcategoryRow({
  row,
  isOpen,
  onToggleStatus,
  onMenuToggle,
  triggerRef,
}) {
  const active = row.status === "Active";

  return (
    <tr>
      <td>{row.category}</td>
      <td className="subcat-strong">{row.name}</td>
      <td>
        <div className="subcat-status-group">
          <button
            type="button"
            role="switch"
            aria-checked={active}
            onClick={() => onToggleStatus(row.id)}
            className={`subcat-switch ${active ? "is-active" : ""}`}
          >
            <span className="subcat-switch-thumb" />
          </button>
          <span className={`subcat-status-label ${active ? "is-active" : ""}`}>
            {active ? "Active" : "Inactive"}
          </span>
        </div>
      </td>
      <td className="subcat-align-right">
        <button
          ref={isOpen ? triggerRef : null}
          type="button"
          aria-label="Subcategory actions"
          aria-expanded={isOpen}
          onClick={(e) => onMenuToggle(row.id, e)}
          className="subcat-menu-btn"
        >
          <MoreVertical size={18} />
        </button>
      </td>
    </tr>
  );
});


export default function SubcategoryManagement() {
  const navigate = useNavigate();
  const [subcategories, setSubcategories] = useState(() => readList(SUBCATEGORY_KEY));

const [isModalOpen, setIsModalOpen] = useState(false);
const [editingId, setEditingId] = useState(null);
const [openMenuId, setOpenMenuId] = useState(null);
const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
const [category, setCategory] = useState("");
const [subcategoryName, setSubcategoryName] = useState("");
const [error, setError] = useState("");

const menuRef = useRef(null);
const triggerRef = useRef(null);
const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(subcategories.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedSubcategories = subcategories.slice(
    startIndex,
    startIndex + pageSize
  );
const categoryOptions = getCategoryOptions();

useEffect(() => {
  localStorage.setItem(SUBCATEGORY_KEY, JSON.stringify(subcategories));
}, [subcategories]);
useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

useEffect(() => {
  const handleOutsideClick = (event) => {
    if (
      menuRef.current?.contains(event.target) ||
      triggerRef.current?.contains(event.target)
    ) {
      return;
    }
    setOpenMenuId(null);
  };

  const handleEscape = (event) => {
    if (event.key === "Escape") {
      setOpenMenuId(null);
    }
  };

  document.addEventListener("mousedown", handleOutsideClick);
  document.addEventListener("keydown", handleEscape);
  return () => {
    document.removeEventListener("mousedown", handleOutsideClick);
    document.removeEventListener("keydown", handleEscape);
  };
}, []);


    const handleMenuToggle = useCallback(
    (id, event) => {
      if (openMenuId === id) {
        setOpenMenuId(null);
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      let left = Math.max(
        8,
        Math.min(rect.right - MENU_WIDTH, window.innerWidth - MENU_WIDTH - 8)
      );
      let top = rect.bottom + 4;

      if (top + MENU_HEIGHT > window.innerHeight - 8) {
        top = rect.top - MENU_HEIGHT - 4;
      }
      top = Math.max(8, Math.min(top, window.innerHeight - MENU_HEIGHT - 8));

      setMenuPosition({ top, left });
      setOpenMenuId(id);
    },
    [openMenuId]
  );

  const toggleStatus = useCallback((id) => {
    setSubcategories((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Active" ? "Inactive" : "Active" }
          : item
      )
    );
  }, []);

  const openModal = () => {
    setEditingId(null);
    setCategory(categoryOptions[0] || "");
    setSubcategoryName("");
    setError("");
    setOpenMenuId(null);
    setIsModalOpen(true);
  };

  const openEditModal = useCallback((row) => {
    if (row.status !== "Active") return;
    setEditingId(row.id);
    setCategory(row.category || "");
    setSubcategoryName(row.name || "");
    setError("");
    setOpenMenuId(null);
    setIsModalOpen(true);
  }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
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

    if (editingId) {
      setSubcategories((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, category, name: trimmedName } : item
        )
      );
    } else {
      setSubcategories((prev) => [
        ...prev,
        {
          id: crypto.randomUUID ? crypto.randomUUID() : `SUB-${Date.now()}`,
          category,
          name: trimmedName,
          status: "Active",
        },
      ]);
    }
    closeModal();
  };

  const handleDelete = useCallback((row) => {
    if (row.status !== "Active") return;
    if (!window.confirm(`Delete subcategory "${row.name}"?`)) return;

    setSubcategories((prev) => prev.filter((item) => item.id !== row.id));
    setOpenMenuId(null);
  }, []);

  const selectedRow = subcategories.find((item) => item.id === openMenuId);


  return (
    <div className="subcat-page">
            <div className="subcat-header">
        <div className="subcat-header-left">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="subcat-back-btn"
          >
            <ArrowLeft size={15} strokeWidth={2.25} />
          </button>
          <div>
            <h1 className="subcat-title">Subcategory Management</h1>
            <p className="subcat-subtitle">Manage your subcategories</p>
          </div>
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
                            paginatedSubcategories.map((row) => (
                <SubcategoryRow
                  key={row.id}
                  row={row}
                  isOpen={openMenuId === row.id}
                  onToggleStatus={toggleStatus}
                  onMenuToggle={handleMenuToggle}
                  triggerRef={triggerRef}
                />
              ))

            )}

          </tbody>
                </table>

        {subcategories.length > 0 && (
          <div className="subcat-pagination">
            <div className="subcat-pagination-left">
              <span className="subcat-pagination-info">
                Showing {startIndex + 1}–
                {Math.min(startIndex + pageSize, subcategories.length)} of{" "}
                {subcategories.length}
              </span>
              <label className="subcat-page-size">
                <span>Rows per page:</span>
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                    setOpenMenuId(null);
                  }}
                  className="subcat-page-select"
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="subcat-pagination-controls">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  setOpenMenuId(null);
                }}
                className="subcat-page-btn"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      setCurrentPage(page);
                      setOpenMenuId(null);
                    }}
                    className={`subcat-page-btn ${
                      page === safePage ? "is-active" : ""
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  setOpenMenuId(null);
                }}
                className="subcat-page-btn"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      
            {openMenuId &&
        selectedRow &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              top: menuPosition.top,
              left: menuPosition.left,
              width: MENU_WIDTH,
            }}
            className="subcat-menu-portal"
          >
            <button
              type="button"
              disabled={selectedRow.status !== "Active"}
              onClick={() => openEditModal(selectedRow)}
              className="subcat-menu-item"
            >
              <Pencil size={15} />
              Edit
            </button>

            <button
              type="button"
              disabled={selectedRow.status !== "Active"}
              onClick={() => handleDelete(selectedRow)}
              className="subcat-menu-item subcat-menu-item--danger"
            >
              <Trash2 size={15} />
              Delete
            </button>
          </div>,
          document.body
        )}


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
                  {editingId ? "Edit Subcategory" : "Add Subcategory"}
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
                                        {categoryOptions.map((opt) => (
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
                  {editingId ? "Update Subcategory" : "Save Subcategory"}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
