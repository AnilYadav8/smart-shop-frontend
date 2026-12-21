
import {
  useEffect,
  useRef,
  useState,
  useCallback,
  memo,
} from "react";

import { createPortal } from "react-dom";

import {
  Plus,
  X,
  MoreVertical,
  Pencil,
  Trash2,
  Tags,
} from "lucide-react";

const CATEGORY_KEY = "smartshop_categories";
const MENU_WIDTH = 144;
const MENU_HEIGHT = 90;

// Read localStorage
function readList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Individual category row
const CategoryRow = memo(function CategoryRow({
  category,
  isOpen,
  onToggleStatus,
  onMenuToggle,
  onEdit,
  onDelete,
  triggerRef,
}) {
  const active = category.status === "Active";

  return (
    <tr className="hover:bg-slate-50">
      <td className="break-words px-4 py-4 text-sm font-medium text-slate-700">
        {category.name}
      </td>

      <td className="break-words px-4 py-4 text-sm text-slate-600">
        {category.shortName || "-"}
      </td>

      {/* Status */}
      <td className="px-4 py-4">
        <div className="flex w-[115px] items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={active}
            onClick={() => onToggleStatus(category.id)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
              active ? "bg-green-500" : "bg-slate-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                active ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>

          <span
            className={`w-[55px] shrink-0 text-xs font-semibold ${
              active ? "text-green-600" : "text-slate-500"
            }`}
          >
            {active ? "Active" : "Inactive"}
          </span>
        </div>
      </td>

      {/* Three dots */}
      <td className="px-4 py-4 text-right">
        <button
          ref={isOpen ? triggerRef : null}
          type="button"
          aria-label="Category actions"
          aria-expanded={isOpen}
          onClick={(event) => onMenuToggle(category.id, event)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        >
          <MoreVertical size={18} />
        </button>
      </td>
    </tr>
  );
});

export default function CategoryManagement() {
  const [categories, setCategories] = useState(() =>
    readList(CATEGORY_KEY)
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const [menuPosition, setMenuPosition] = useState({
    top: 0,
    left: 0,
  });

  const [form, setForm] = useState({
    name: "",
    shortName: "",
  });

  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  // Save categories
  useEffect(() => {
    localStorage.setItem(
      CATEGORY_KEY,
      JSON.stringify(categories)
    );
  }, [categories]);

  // Close menu when clicking outside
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

  // Open and position the menu outside the table
  const handleMenuToggle = useCallback((id, event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    if (openMenuId === id) {
      setOpenMenuId(null);
      return;
    }

    let left = rect.right - MENU_WIDTH;
    let top = rect.bottom + 4;

    // Keep menu inside viewport
    left = Math.max(
      8,
      Math.min(left, window.innerWidth - MENU_WIDTH - 8)
    );

    // Open above if there is not enough space below
    if (top + MENU_HEIGHT > window.innerHeight - 8) {
      top = rect.top - MENU_HEIGHT - 4;
    }

    top = Math.max(
      8,
      Math.min(top, window.innerHeight - MENU_HEIGHT - 8)
    );

    setMenuPosition({ top, left });
    setOpenMenuId(id);
  }, [openMenuId]);

  // Toggle Active / Inactive
  const toggleStatus = useCallback((id) => {
    setCategories((current) =>
      current.map((category) =>
        category.id === id
          ? {
              ...category,
              status:
                category.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : category
      )
    );
  }, []);

  // Add category
  const openAddModal = () => {
    setEditingId(null);

    setForm({
      name: "",
      shortName: "",
    });

    setOpenMenuId(null);
    setModalOpen(true);
  };

  // Edit category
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

  // Close modal
  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);

    setForm({
      name: "",
      shortName: "",
    });
  };

  // Input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Add / Update category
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
            ? {
                ...category,
                name: categoryName,
                shortName: categoryShortName,
              }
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

      setCategories((current) => [
        ...current,
        newCategory,
      ]);
    }

    closeModal();
  };

  // Delete category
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

  // Currently selected category for the portal menu
  const selectedCategory =
    categories.find((category) => category.id === openMenuId);

  return (
    <div className="w-full space-y-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Category Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your categories
          </p>
        </div>

        {/* Add Category Button - ORANGE */}
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* Category Table */}
      <div className="w-full overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">

        <table className="w-full table-fixed text-left">

          <thead className="bg-slate-50">
            <tr>
              <th className="w-[35%] px-4 py-4 text-sm font-semibold text-slate-600">
                Category Name
              </th>

              <th className="w-[25%] px-4 py-4 text-sm font-semibold text-slate-600">
                Category Short Name
              </th>

              <th className="w-[25%] px-4 py-4 text-sm font-semibold text-slate-600">
                Status
              </th>

              <th className="w-[15%] px-4 py-4 text-right text-sm font-semibold text-slate-600">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {categories.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-14 text-center">
                  <div className="flex flex-col items-center">
                    <Tags
                      size={36}
                      className="mb-3 text-slate-300"
                    />

                    <p className="font-semibold text-slate-600">
                      No categories found
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      Click Add Category to create your first category.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <CategoryRow
                  key={category.id}
                  category={category}
                  isOpen={openMenuId === category.id}
                  onToggleStatus={toggleStatus}
                  onMenuToggle={handleMenuToggle}
                  onEdit={openEditModal}
                  onDelete={deleteCategory}
                  triggerRef={triggerRef}
                />
              ))
            )}

          </tbody>
        </table>
      </div>

      {/* Three-dot menu rendered OUTSIDE the table */}
      {openMenuId && selectedCategory &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: "fixed",
              top: menuPosition.top,
              left: menuPosition.left,
              width: MENU_WIDTH,
              zIndex: 99999,
            }}
            className="rounded-lg border border-slate-200 bg-white p-1 text-left shadow-xl"
          >
            <button
              type="button"
              disabled={selectedCategory.status !== "Active"}
              onClick={() => openEditModal(selectedCategory)}
              className="flex w-full items-center gap-2 rounded-md p-2 text-sm text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Pencil size={15} />
              Edit
            </button>

            <button
              type="button"
              disabled={selectedCategory.status !== "Active"}
              onClick={() => deleteCategory(selectedCategory)}
              className="flex w-full items-center gap-2 rounded-md p-2 text-sm text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={15} />
              Delete
            </button>
          </div>,
          document.body
        )
      }

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {editingId ? "Edit Category" : "Add Category"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter category details below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="categoryName"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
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
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="categoryShortName"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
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
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

              <div className="mt-8 flex justify-end gap-3">

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                {/* Save Category Button - ORANGE */}
                <button
                  type="submit"
                  className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
                >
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
