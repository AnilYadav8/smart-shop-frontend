import {
  useEffect,
  useRef,
  useState,
  useCallback,
  memo,
} from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  X,
  MoreVertical,
  Pencil,
  Trash2,
  Tags,
} from "lucide-react";

import "./CategoryManagement.css";



const CATEGORY_KEY = "smartshop_categories";
const MENU_WIDTH = 144;
const MENU_HEIGHT = 90;
const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];


function readList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

const CategoryRow = memo(function CategoryRow({
  category,
  isOpen,
  onToggleStatus,
  onMenuToggle,
  triggerRef,
}) {
  const active = category.status === "Active";

  return (
    <tr>
      <td className="cat-td cat-td--name">{category.name}</td>

      <td className="cat-td cat-td--short">{category.shortName || "-"}</td>

      <td className="cat-td">
        <div className="cat-status-group">
          <button
            type="button"
            role="switch"
            aria-checked={active}
            onClick={() => onToggleStatus(category.id)}
            className={`cat-switch ${active ? "is-active" : ""}`}
          >
            <span className="cat-switch-thumb" />
          </button>

          <span className={`cat-status-label ${active ? "is-active" : ""}`}>
            {active ? "Active" : "Inactive"}
          </span>
        </div>
      </td>

      <td className="cat-td cat-td--actions">
        <button
          ref={isOpen ? triggerRef : null}
          type="button"
          aria-label="Category actions"
          aria-expanded={isOpen}
          onClick={(event) => onMenuToggle(category.id, event)}
          className="cat-menu-btn"
        >
          <MoreVertical size={18} />
        </button>
      </td>
    </tr>
  );
});

export default function CategoryManagement() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState(() => readList(CATEGORY_KEY));

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const [form, setForm] = useState({ name: "", shortName: "" });

  const menuRef = useRef(null);
  const triggerRef = useRef(null);
  const [pageSize, setPageSize] = useState(5);
const [currentPage, setCurrentPage] = useState(1);

const totalPages = Math.max(1, Math.ceil(categories.length / pageSize));
const safePage = Math.min(currentPage, totalPages);
const startIndex = (safePage - 1) * pageSize;
const paginatedCategories = categories.slice(startIndex, startIndex + pageSize);


  useEffect(() => {
    localStorage.setItem(CATEGORY_KEY, JSON.stringify(categories));
  }, [categories]);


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
      const rect = event.currentTarget.getBoundingClientRect();

      if (openMenuId === id) {
        setOpenMenuId(null);
        return;
      }

      let left = rect.right - MENU_WIDTH;
      let top = rect.bottom + 4;

      left = Math.max(8, Math.min(left, window.innerWidth - MENU_WIDTH - 8));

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
    setCategories((current) =>
      current.map((category) =>
        category.id === id
          ? {
              ...category,
              status: category.status === "Active" ? "Inactive" : "Active",
            }
          : category
      )
    );
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setForm({ name: "", shortName: "" });
    setOpenMenuId(null);
    setModalOpen(true);
  };

  const openEditModal = useCallback((category) => {
    if (category.status !== "Active") return;

    setEditingId(category.id);
    setForm({
      name: category.name || "",
      shortName: category.shortName || "",
    });
    setOpenMenuId(null);
    setModalOpen(true);
  }, []);

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm({ name: "", shortName: "" });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const categoryName = form.name.trim();
    const categoryShortName = form.shortName.trim();

    if (!categoryName || !categoryShortName) {
      alert("Please fill in both category fields.");
      return;
    }

    if (editingId) {
      setCategories((current) =>
        current.map((category) =>
          category.id === editingId
            ? { ...category, name: categoryName, shortName: categoryShortName }
            : category
        )
      );
    } else {
      const newCategory = {
        id: crypto.randomUUID(),
        name: categoryName,
        shortName: categoryShortName,
        status: "Active",
      };
      setCategories((current) => [...current, newCategory]);
    }

    closeModal();
  };

  const deleteCategory = useCallback((category) => {
    if (category.status !== "Active") return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );
    if (!confirmed) return;

    setCategories((current) =>
      current.filter((item) => item.id !== category.id)
    );
    setOpenMenuId(null);
  }, []);

  const selectedCategory = categories.find(
    (category) => category.id === openMenuId
  );

  return (
    <div className="cat-page">
            <div className="cat-header">
        <div className="cat-header-left">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="cat-back-btn"
          >
                        <ArrowLeft size={15} strokeWidth={2.25} />

          </button>
          <div>
            <h1 className="cat-title">Category Management</h1>
            <p className="cat-subtitle">Manage your categories</p>
          </div>
        </div>


        <button type="button" onClick={openAddModal} className="cat-add-btn">
          <Plus size={18} />
          Add Category
        </button>
      </div>

      <div className="cat-card">
        <table className="cat-table">
          <thead className="cat-thead">
            <tr>
              <th className="cat-th cat-th--name">Category Name</th>
              <th className="cat-th cat-th--short">Category Short Name</th>
              <th className="cat-th cat-th--status">Status</th>
              <th className="cat-th cat-th--actions">Actions</th>
            </tr>
          </thead>

          <tbody className="cat-tbody">
            {categories.length === 0 ? (
              <tr>
                <td colSpan="4" className="cat-empty">
                  <div className="cat-empty-inner">
                    <Tags size={36} className="cat-empty-icon" />
                    <p className="cat-empty-title">No categories found</p>
                    <p className="cat-empty-sub">
                      Click Add Category to create your first category.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
                            paginatedCategories.map((category) => (
                <CategoryRow
                  key={category.id}
                  category={category}
                  isOpen={openMenuId === category.id}
                  onToggleStatus={toggleStatus}
                  onMenuToggle={handleMenuToggle}
                  triggerRef={triggerRef}
                />
              ))

            )}
          </tbody>
                </table>

        {categories.length > 0 && (
          <div className="cat-pagination">
            <div className="cat-pagination-left">
              <span className="cat-pagination-info">
                Showing {startIndex + 1}–{Math.min(startIndex + pageSize, categories.length)} of{" "}
                {categories.length}
              </span>
              <label className="cat-page-size">
                <span>Rows per page:</span>
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                    setOpenMenuId(null);
                  }}
                  className="cat-page-select"
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="cat-pagination-controls">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  setOpenMenuId(null);
                }}
                className="cat-page-btn"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => {
                    setCurrentPage(page);
                    setOpenMenuId(null);
                  }}
                  className={`cat-page-btn ${page === safePage ? "is-active" : ""}`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  setOpenMenuId(null);
                }}
                className="cat-page-btn"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>


      {openMenuId &&
        selectedCategory &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              top: menuPosition.top,
              left: menuPosition.left,
              width: MENU_WIDTH,
            }}
            className="cat-menu-portal"
          >
            <button
              type="button"
              disabled={selectedCategory.status !== "Active"}
              onClick={() => openEditModal(selectedCategory)}
              className="cat-menu-item"
            >
              <Pencil size={15} />
              Edit
            </button>

            <button
              type="button"
              disabled={selectedCategory.status !== "Active"}
              onClick={() => deleteCategory(selectedCategory)}
              className="cat-menu-item cat-menu-item--danger"
            >
              <Trash2 size={15} />
              Delete
            </button>
          </div>,
          document.body
        )}

      {modalOpen && (
        <div className="cat-backdrop">
          <div className="cat-modal">
            <div className="cat-modal-header">
              <div>
                <h2 className="cat-modal-title">
                  {editingId ? "Edit Category" : "Add Category"}
                </h2>
                <p className="cat-modal-sub">Enter category details below.</p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="cat-modal-close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="cat-form-grid">
                <div>
                  <label htmlFor="categoryName" className="cat-label">
                    Category Name
                  </label>
                  <input
                    id="categoryName"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter category name"
                    required
                    className="cat-input"
                  />
                </div>

                <div>
                  <label htmlFor="categoryShortName" className="cat-label">
                    Category Short Name
                  </label>
                  <input
                    id="categoryShortName"
                    type="text"
                    name="shortName"
                    value={form.shortName}
                    onChange={handleChange}
                    placeholder="Enter short name"
                    required
                    className="cat-input"
                  />
                </div>
              </div>

              <div className="cat-modal-actions">
                <button
                  type="button"
                  onClick={closeModal}
                  className="cat-cancel-btn"
                >
                  Cancel
                </button>

                <button type="submit" className="cat-submit-btn">
                  {editingId ? "Update Category" : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
