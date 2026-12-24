import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Package,
  FolderTree,
  Layers,
  Tag,
  Ruler,
  SlidersHorizontal,
  ChevronDown,
  Check,
  Search,
  Plus,
  X,
} from "lucide-react";
import "./ProductManagement.css";

const NAV_TABS = [
  { id: "product", label: "Product", icon: Package },
  { id: "category", label: "Category", icon: FolderTree },
  { id: "subcategory", label: "Subcategory", icon: Layers },
  { id: "brand", label: "Brand", icon: Tag },
  { id: "unit", label: "Unit", icon: Ruler },
  { id: "variants", label: "Variants", icon: SlidersHorizontal },
];

const CATEGORY_OPTIONS = [
  "Electronics",
  "Groceries",
  "Apparel",
  "Home & Kitchen",
  "Personal Care",
];

const BRAND_OPTIONS = [
  "SmartTech",
  "FreshBasket",
  "UrbanWear",
  "HomeEase",
  "PureCare",
];

const INITIAL_PRODUCTS = [
  {
    id: "PRD-101",
    name: "Wireless Barcode Scanner",
    category: "Electronics",
    subcategory: "POS Hardware",
    brand: "SmartTech",
    unit: "Piece",
    variants: "Black, USB-C",
    stock: 42,
    price: "₹3,499",
    status: "Active",
  },
  {
    id: "PRD-102",
    name: "Organic Basmati Rice",
    category: "Groceries",
    subcategory: "Grains",
    brand: "FreshBasket",
    unit: "Kg",
    variants: "5kg, 10kg",
    stock: 128,
    price: "₹890",
    status: "Active",
  },
  {
    id: "PRD-103",
    name: "Cotton Crew T-Shirt",
    category: "Apparel",
    subcategory: "Menswear",
    brand: "UrbanWear",
    unit: "Piece",
    variants: "S, M, L, XL",
    stock: 19,
    price: "₹599",
    status: "Low Stock",
  },
  {
    id: "PRD-104",
    name: "Stainless Steel Kettle",
    category: "Home & Kitchen",
    subcategory: "Appliances",
    brand: "HomeEase",
    unit: "Piece",
    variants: "1.5L, 2.0L",
    stock: 54,
    price: "₹1,299",
    status: "Active",
  },
  {
    id: "PRD-105",
    name: "Herbal Face Wash",
    category: "Personal Care",
    subcategory: "Skincare",
    brand: "PureCare",
    unit: "Bottle",
    variants: "100ml, 200ml",
    stock: 0,
    price: "₹249",
    status: "Out of Stock",
  },
];

const CATEGORIES_DATA = [
  { id: "CAT-01", name: "Electronics", subcategories: 6, products: 48, status: "Active" },
  { id: "CAT-02", name: "Groceries", subcategories: 12, products: 210, status: "Active" },
  { id: "CAT-03", name: "Apparel", subcategories: 8, products: 95, status: "Active" },
  { id: "CAT-04", name: "Home & Kitchen", subcategories: 7, products: 64, status: "Active" },
  { id: "CAT-05", name: "Personal Care", subcategories: 5, products: 72, status: "Active" },
];

const SUBCATEGORIES_DATA = [
  { id: "SUB-01", name: "POS Hardware", category: "Electronics", brand: "SmartTech", items: 14 },
  { id: "SUB-02", name: "Grains", category: "Groceries", brand: "FreshBasket", items: 52 },
  { id: "SUB-03", name: "Menswear", category: "Apparel", brand: "UrbanWear", items: 38 },
  { id: "SUB-04", name: "Appliances", category: "Home & Kitchen", brand: "HomeEase", items: 27 },
  { id: "SUB-05", name: "Skincare", category: "Personal Care", brand: "PureCare", items: 31 },
];

const BRANDS_DATA = [
  { id: "BRD-01", name: "SmartTech", category: "Electronics", products: 24, origin: "India" },
  { id: "BRD-02", name: "FreshBasket", category: "Groceries", products: 110, origin: "India" },
  { id: "BRD-03", name: "UrbanWear", category: "Apparel", products: 62, origin: "India" },
  { id: "BRD-04", name: "HomeEase", category: "Home & Kitchen", products: 41, origin: "India" },
  { id: "BRD-05", name: "PureCare", category: "Personal Care", products: 35, origin: "India" },
];

const UNITS_DATA = [
  { id: "UNT-01", name: "Piece", shortCode: "pcs", precision: "0", category: "Electronics", brand: "SmartTech" },
  { id: "UNT-02", name: "Kilogram", shortCode: "kg", precision: "2", category: "Groceries", brand: "FreshBasket" },
  { id: "UNT-03", name: "Bottle", shortCode: "btl", precision: "0", category: "Personal Care", brand: "PureCare" },
  { id: "UNT-04", name: "Box", shortCode: "box", precision: "0", category: "Home & Kitchen", brand: "HomeEase" },
];

const VARIANTS_DATA = [
  { id: "VAR-01", attribute: "Size", values: "S, M, L, XL", category: "Apparel", brand: "UrbanWear" },
  { id: "VAR-02", attribute: "Capacity", values: "1.5L, 2.0L", category: "Home & Kitchen", brand: "HomeEase" },
  { id: "VAR-03", attribute: "Pack Weight", values: "5kg, 10kg", category: "Groceries", brand: "FreshBasket" },
  { id: "VAR-04", attribute: "Connectivity", values: "USB-C, Wireless", category: "Electronics", brand: "SmartTech" },
];

function MultiSelectDropdown({
  label,
  options,
  selected,
  onToggle,
  onClear,
  isOpen,
  onOpenToggle,
  dropdownRef,
}) {
  const buttonText =
    selected.length === 0
      ? label
      : selected.length === 1
      ? `${label}: ${selected[0]}`
      : `${label} (${selected.length})`;

  return (
    <div className="pm-multiselect" ref={dropdownRef}>
      <button
        type="button"
        onClick={onOpenToggle}
        aria-expanded={isOpen}
        className={`pm-multiselect-btn ${selected.length > 0 ? "has-selection" : ""}`}
      >
        <span>{buttonText}</span>
        <ChevronDown size={14} className={isOpen ? "rotated" : ""} />
      </button>

      {isOpen && (
        <div className="pm-multiselect-menu" role="listbox" aria-label={label}>
          <div className="pm-multiselect-header">
            <span>Select {label}</span>
            {selected.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="pm-multiselect-clear"
              >
                Clear
              </button>
            )}
          </div>

          <div className="pm-multiselect-list">
            {options.map((option) => {
              const checked = selected.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  role="option"
                  aria-selected={checked}
                  onClick={() => onToggle(option)}
                  className={`pm-multiselect-option ${checked ? "is-checked" : ""}`}
                >
                  <span className={`pm-checkbox ${checked ? "is-checked" : ""}`}>
                    {checked && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductManagement() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("product");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(null); // "category" | "brand" | null
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [productForm, setProductForm] = useState({
    id: "",
    name: "",
    category: CATEGORY_OPTIONS[0],
    subcategory: "",
    brand: BRAND_OPTIONS[0],
    unit: "Piece",
    variants: "",
    stock: "",
    price: "",
    status: "Active",
  });


  const categoryRef = useRef(null);
  const brandRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const clickedCategory = categoryRef.current?.contains(event.target);
      const clickedBrand = brandRef.current?.contains(event.target);
      if (!clickedCategory && !clickedBrand) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const toggleSelection = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const matchesFilters = (category, brand, textParts = []) => {
    const categoryMatch =
      selectedCategories.length === 0 || selectedCategories.includes(category);
    const brandMatch =
      selectedBrands.length === 0 || selectedBrands.includes(brand);
    const query = searchQuery.trim().toLowerCase();
    const searchMatch =
      !query ||
      [category, brand, ...textParts].some((part) =>
        String(part).toLowerCase().includes(query)
      );
    return categoryMatch && brandMatch && searchMatch;
  };
const filteredProducts = useMemo(
    () =>
      products.filter((row) =>
        matchesFilters(row.category, row.brand, [row.id, row.name, row.subcategory])
      ),
    [products, selectedCategories, selectedBrands, searchQuery]
  );


  const filteredCategories = useMemo(
    () =>
      CATEGORIES_DATA.filter((row) => {
        const catOk =
          selectedCategories.length === 0 || selectedCategories.includes(row.name);
        const searchOk =
          !searchQuery.trim() ||
          row.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
        return catOk && searchOk;
      }),
    [selectedCategories, searchQuery]
  );

  const filteredSubcategories = useMemo(
    () =>
      SUBCATEGORIES_DATA.filter((row) =>
        matchesFilters(row.category, row.brand, [row.id, row.name])
      ),
    [selectedCategories, selectedBrands, searchQuery]
  );

  const filteredBrands = useMemo(
    () =>
      BRANDS_DATA.filter((row) => {
        const brandOk =
          selectedBrands.length === 0 || selectedBrands.includes(row.name);
        const catOk =
          selectedCategories.length === 0 ||
          selectedCategories.includes(row.category);
        const searchOk =
          !searchQuery.trim() ||
          row.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
        return brandOk && catOk && searchOk;
      }),
    [selectedCategories, selectedBrands, searchQuery]
  );

  const filteredUnits = useMemo(
    () =>
      UNITS_DATA.filter((row) =>
        matchesFilters(row.category, row.brand, [row.id, row.name, row.shortCode])
      ),
    [selectedCategories, selectedBrands, searchQuery]
  );

  const filteredVariants = useMemo(
    () =>
      VARIANTS_DATA.filter((row) =>
        matchesFilters(row.category, row.brand, [row.id, row.attribute, row.values])
      ),
    [selectedCategories, selectedBrands, searchQuery]
  );

  const hasActiveFilters =
    selectedCategories.length > 0 || selectedBrands.length > 0 || searchQuery.trim() !== "";
const clearAllFilters = () => {
  setSelectedCategories([]);
  setSelectedBrands([]);
  setSearchQuery("");
};

const openAddModal = () => {
    setFormError("");
    setProductForm({
      id: `PRD-${101 + products.length}`,
      name: "",
      category: CATEGORY_OPTIONS[0],
      subcategory: "",
      brand: BRAND_OPTIONS[0],
      unit: "Piece",
      variants: "",
      stock: "",
      price: "",
      status: "Active",
    });
    setIsAddModalOpen(true);
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setFormError("");
  };

  const handleProductChange = (e) => {
    const { name, value } = e.target;
    setProductForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProductSubmit = (e) => {
    e.preventDefault();

    if (!productForm.id.trim() || !productForm.name.trim() || !productForm.price.trim()) {
      setFormError("SKU, Product Name, and Price are required.");
      return;
    }

    const numericStock = Number(productForm.stock || 0);
    const formattedPrice = productForm.price.trim().startsWith("₹")
      ? productForm.price.trim()
      : `₹${productForm.price.trim()}`;

    const newProduct = {
      id: productForm.id.trim(),
      name: productForm.name.trim(),
      category: productForm.category,
      subcategory: productForm.subcategory.trim() || "-",
      brand: productForm.brand,
      unit: productForm.unit.trim() || "Piece",
      variants: productForm.variants.trim() || "-",
      stock: Number.isNaN(numericStock) ? 0 : numericStock,
      price: formattedPrice,
      status: productForm.status,
    };

    setProducts((prev) => [newProduct, ...prev]);
    closeAddModal();
  };

  return (
    <div className="pm-page">
      {/* Top Title Header (matches Payment Management header style) */}
      <div className="pm-header">
        <div>
          <h1 className="pm-title">Product Management</h1>
          <p className="pm-subtitle">
            Manage products, categories, subcategories, brands, units, and variants.
          </p>
        </div>

        
      </div>

      {/* Navbar Box: Left tabs + Right multi-select Category & Brand filters */}
      <nav className="pm-navbar-box" aria-label="Product Management Navigation">
        <div className="pm-tabs">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
                                          <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tab.id === "category") {
                    navigate("/categories");
                    return;
                  }
                  if (tab.id === "subcategory") {
                    navigate("/subcategories");
                    return;
                  }
                  setActiveTab(tab.id);
                }}
                className={`pm-tab-btn ${isActive ? "is-active" : ""}`}
              >


                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="pm-filters">
          <MultiSelectDropdown
            label="Category"
            options={CATEGORY_OPTIONS}
            selected={selectedCategories}
            onToggle={(val) => toggleSelection(setSelectedCategories, val)}
            onClear={() => setSelectedCategories([])}
            isOpen={openDropdown === "category"}
            onOpenToggle={() =>
              setOpenDropdown((prev) => (prev === "category" ? null : "category"))
            }
            dropdownRef={categoryRef}
          />

          <MultiSelectDropdown
            label="Brand"
            options={BRAND_OPTIONS}
            selected={selectedBrands}
            onToggle={(val) => toggleSelection(setSelectedBrands, val)}
            onClear={() => setSelectedBrands([])}
            isOpen={openDropdown === "brand"}
            onOpenToggle={() =>
              setOpenDropdown((prev) => (prev === "brand" ? null : "brand"))
            }
            dropdownRef={brandRef}
          />
        </div>
      </nav>

      {/* Active Filter Chips + Search Bar */}
      <div className="pm-toolbar">
        <div className="pm-chips">
          {selectedCategories.map((cat) => (
            <span key={`cat-${cat}`} className="pm-chip pm-chip--category">
              Category: {cat}
              <button
                type="button"
                aria-label={`Remove ${cat}`}
                onClick={() => toggleSelection(setSelectedCategories, cat)}
              >
                <X size={12} />
              </button>
            </span>
          ))}

          {selectedBrands.map((brand) => (
            <span key={`brand-${brand}`} className="pm-chip pm-chip--brand">
              Brand: {brand}
              <button
                type="button"
                aria-label={`Remove ${brand}`}
                onClick={() => toggleSelection(setSelectedBrands, brand)}
              >
                <X size={12} />
              </button>
            </span>
          ))}

          {hasActiveFilters && (
            <button type="button" onClick={clearAllFilters} className="pm-reset-link">
              Reset filters
            </button>
          )}
          
        </div>
        

       <div className="pm-toolbar-right">
          <button
            type="button"
            className="pm-primary-btn"
            onClick={openAddModal}
          >
            <Plus size={16} />
            <span>Add {NAV_TABS.find((t) => t.id === activeTab)?.label}</span>
          </button>

          <div className="pm-search-box">
            <Search size={15} className="pm-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab}...`}
              className="pm-search-input"
            />
          </div>
        </div>
        
        
        
      </div>

      {/* Section Content Table */}
      <div className="pm-card">
        {activeTab === "product" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Subcategory</th>
                  <th>Brand</th>
                  <th>Unit</th>
                  <th>Variants</th>
                  <th>Stock</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="pm-empty">
                      No products match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td>{row.category}</td>
                      <td>{row.subcategory}</td>
                      <td>{row.brand}</td>
                      <td>{row.unit}</td>
                      <td>{row.variants}</td>
                      <td>{row.stock}</td>
                      <td className="pm-strong">{row.price}</td>
                      <td>
                        <span
                          className={`pm-status ${
                            row.status === "Active"
                              ? "is-active"
                              : row.status === "Low Stock"
                              ? "is-warning"
                              : "is-danger"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "category" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Category</th>
                  <th>Subcategories</th>
                  <th>Products</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="pm-empty">
                      No categories match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredCategories.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td>{row.subcategories}</td>
                      <td>{row.products}</td>
                      <td>
                        <span className="pm-status is-active">{row.status}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "subcategory" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Subcategory</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Items</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubcategories.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="pm-empty">
                      No subcategories match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredSubcategories.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td>{row.category}</td>
                      <td>{row.brand}</td>
                      <td>{row.items}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "brand" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Brand</th>
                  <th>Primary Category</th>
                  <th>Products</th>
                  <th>Origin</th>
                </tr>
              </thead>
              <tbody>
                {filteredBrands.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="pm-empty">
                      No brands match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredBrands.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td>{row.category}</td>
                      <td>{row.products}</td>
                      <td>{row.origin}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "unit" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Unit Name</th>
                  <th>Code</th>
                  <th>Decimals</th>
                  <th>Category</th>
                  <th>Brand</th>
                </tr>
              </thead>
              <tbody>
                {filteredUnits.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="pm-empty">
                      No units match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredUnits.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.name}</td>
                      <td className="pm-mono">{row.shortCode}</td>
                      <td>{row.precision}</td>
                      <td>{row.category}</td>
                      <td>{row.brand}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "variants" && (
          <div className="pm-table-wrap">
            <table className="pm-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Attribute</th>
                  <th>Values</th>
                  <th>Category</th>
                  <th>Brand</th>
                </tr>
              </thead>
              <tbody>
                {filteredVariants.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="pm-empty">
                      No variants match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredVariants.map((row) => (
                    <tr key={row.id}>
                      <td className="pm-mono">{row.id}</td>
                      <td className="pm-strong">{row.attribute}</td>
                      <td>{row.values}</td>
                      <td>{row.category}</td>
                      <td>{row.brand}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {isAddModalOpen && (
        <div className="pm-modal-overlay" onClick={closeAddModal}>
          <div
            className="pm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-product-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pm-modal-header">
              <button
                type="button"
                className="pm-modal-close"
                onClick={closeAddModal}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
              <div>
                
                <h2 id="add-product-title" className="pm-modal-title">
                  Add New Product
                </h2>
                <p className="pm-modal-subtitle">
                  Enter product details to add it to your inventory.
                </p>
              </div>
              
            </div>

            <form className="pm-modal-form" onSubmit={handleAddProductSubmit}>
              {formError && <div className="pm-form-error">{formError}</div>}

              <div className="pm-form-grid">
                <div className="pm-form-group">
                  <label htmlFor="pm-sku">SKU *</label>
                  <input
                    id="pm-sku"
                    name="id"
                    type="text"
                    placeholder="e.g. PRD-106"
                    value={productForm.id}
                    onChange={handleProductChange}
                  />
                </div>

                <div className="pm-form-group">
                  <label htmlFor="pm-name">Product Name *</label>
                  <input
                    id="pm-name"
                    name="name"
                    type="text"
                    placeholder="Enter product name"
                    value={productForm.name}
                    onChange={handleProductChange}
                  />
                </div>

                <div className="pm-form-group">
                  <label htmlFor="pm-category">Category</label>
                  <select
                    id="pm-category"
                    name="category"
                    value={productForm.category}
                    onChange={handleProductChange}
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pm-form-group">
                  <label htmlFor="pm-subcategory">Subcategory</label>
                  <input
                    id="pm-subcategory"
                    name="subcategory"
                    type="text"
                    placeholder="e.g. Grains"
                    value={productForm.subcategory}
                    onChange={handleProductChange}
                  />
                </div>

                <div className="pm-form-group">
                  <label htmlFor="pm-brand">Brand</label>
                  <select
                    id="pm-brand"
                    name="brand"
                    value={productForm.brand}
                    onChange={handleProductChange}
                  >
                    {BRAND_OPTIONS.map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pm-form-group">
                  <label htmlFor="pm-unit">Unit</label>
                  <input
                    id="pm-unit"
                    name="unit"
                    type="text"
                    placeholder="Piece, Kg, Bottle..."
                    value={productForm.unit}
                    onChange={handleProductChange}
                  />
                </div>

                <div className="pm-form-group">
                  <label htmlFor="pm-variants">Variants</label>
                  <input
                    id="pm-variants"
                    name="variants"
                    type="text"
                    placeholder="e.g. 5kg, 10kg or S, M, L"
                    value={productForm.variants}
                    onChange={handleProductChange}
                  />
                </div>

                <div className="pm-form-group">
                  <label htmlFor="pm-stock">Stock</label>
                  <input
                    id="pm-stock"
                    name="stock"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={productForm.stock}
                    onChange={handleProductChange}
                  />
                </div>

                <div className="pm-form-group">
                  <label htmlFor="pm-price">Price (₹) *</label>
                  <input
                    id="pm-price"
                    name="price"
                    type="text"
                    placeholder="e.g. 499"
                    value={productForm.price}
                    onChange={handleProductChange}
                  />
                </div>

                <div className="pm-form-group">
                  <label htmlFor="pm-status">Status</label>
                  <select
                    id="pm-status"
                    name="status"
                    value={productForm.status}
                    onChange={handleProductChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
              </div>

              <div className="pm-modal-footer">
                <button
                  type="button"
                  className="pm-secondary-btn"
                  onClick={closeAddModal}
                >
                  Cancel
                </button>
                <button type="submit" className="pm-primary-btn">
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}