
// import { useEffect, useMemo, useState } from "react";
// import {
//   Plus,
//   Search,
//   X,
//   Building2,
//   Store,
//   Pencil,
//   Trash2,
//   CheckCircle,
//   ChevronDown,
// } from "lucide-react";

// const COMPANY_KEY = "smartshop_registered_companies";
// const SHOP_KEY = "smartshop_registered_shops";

// const readStorage = (key) => {
//   try {
//     const data = JSON.parse(localStorage.getItem(key) || "[]");
//     return Array.isArray(data) ? data : [];
//   } catch {
//     return [];
//   }
// };

// const saveStorage = (key, data) => {
//   try {
//     localStorage.setItem(key, JSON.stringify(data));
//     return true;
//   } catch (error) {
//     console.error(error);
//     alert("Data save nahi ho paya.");
//     return false;
//   }
// };

// const companyName = (company) =>
//   company?.companyName || company?.name || "";

// const companyId = (company, index = 0) =>
//   String(company?.id || company?._id || `company-${index}`);

// const emptyCompany = {
//   companyName: "",
//   ownerName: "",
//   phone: "",
//   email: "",
//   gst: "",
//   address: "",
//   status: "Active",
// };

// const emptyShop = {
//   shopType: "",
//   companyId: "",
//   companyName: "",
//   name: "",
//   shopName: "",
//   owner: "",
//   ownerName: "",
//   managerName: "",
//   phone: "",
//   email: "",
//   gst: "",
//   address: "",
//   status: "Active",
// };

// function FormField({
//   label,
//   name,
//   value,
//   onChange,
//   required = false,
//   type = "text",
//   placeholder,
// }) {
//   return (
//     <div>
//       <label style={labelStyle}>
//         {label} {required && <span style={{ color: "#dc2626" }}>*</span>}
//       </label>

//       <input
//         type={type}
//         value={value ?? ""}
//         onChange={(e) => onChange(name, e.target.value)}
//         required={required}
//         placeholder={placeholder || `Enter ${label}`}
//         style={inputStyle}
//       />
//     </div>
//   );
// }

// function FormTextarea({ label, value, onChange, placeholder }) {
//   return (
//     <div>
//       <label style={labelStyle}>{label}</label>
//       <textarea
//         value={value ?? ""}
//         onChange={onChange}
//         placeholder={placeholder || `Enter ${label}`}
//         style={{
//           ...inputStyle,
//           minHeight: "75px",
//           resize: "vertical",
//         }}
//       />
//     </div>
//   );
// }

// const inputStyle = {
//   width: "100%",
//   padding: "11px 13px",
//   border: "1px solid #dfe3eb",
//   borderRadius: "8px",
//   fontSize: "14px",
//   outline: "none",
//   boxSizing: "border-box",
//   backgroundColor: "#ffffff",
//   color: "#202938",
//   caretColor: "#202938",
//   opacity: 1,
//   WebkitTextFillColor: "#202938",
// };

// const labelStyle = {
//   display: "block",
//   marginBottom: "7px",
//   fontSize: "13px",
//   fontWeight: 600,
//   color: "#374151",
// };

// export default function ShopManagement() {
//   const [companyList, setCompanyList] = useState(() =>
//     readStorage(COMPANY_KEY)
//   );

//   const [shopList, setShopList] = useState(() =>
//     readStorage(SHOP_KEY)
//   );

//   const [showCompanyForm, setShowCompanyForm] = useState(false);
//   const [companyForm, setCompanyForm] = useState(emptyCompany);

//   const [showShopForm, setShowShopForm] = useState(false);
//   const [shopForm, setShopForm] = useState(emptyShop);

//   const [companySearch, setCompanySearch] = useState("");
//   const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
//   const [shopSearch, setShopSearch] = useState("");

//   const [selectedCompany, setSelectedCompany] = useState(null);
//   const [editingShopId, setEditingShopId] = useState(null);

//   useEffect(() => {
//     const refreshCompanies = () => {
//       setCompanyList(readStorage(COMPANY_KEY));
//     };

//     const refreshShops = () => {
//       setShopList(readStorage(SHOP_KEY));
//     };

//     window.addEventListener("storage", refreshCompanies);
//     window.addEventListener("smartshop-companies-updated", refreshCompanies);
//     window.addEventListener("smartshop-shops-updated", refreshShops);

//     return () => {
//       window.removeEventListener("storage", refreshCompanies);
//       window.removeEventListener("smartshop-companies-updated", refreshCompanies);
//       window.removeEventListener("smartshop-shops-updated", refreshShops);
//     };
//   }, []);

//   const sortedCompanies = useMemo(() => {
//     return [...companyList].sort(
//       (a, b) =>
//         new Date(b.createdAt || 0).getTime() -
//         new Date(a.createdAt || 0).getTime()
//     );
//   }, [companyList]);

//   const visibleCompanies = useMemo(() => {
//     const search = companySearch.trim().toLowerCase();

//     if (!search) return sortedCompanies.slice(0, 5);

//     return sortedCompanies.filter((company) =>
//       companyName(company).toLowerCase().includes(search)
//     );
//   }, [sortedCompanies, companySearch]);

//   const filteredShops = useMemo(() => {
//     const search = shopSearch.trim().toLowerCase();

//     if (!search) return shopList;

//     return shopList.filter((shop) =>
//       [
//         shop.shopName,
//         shop.name,
//         shop.companyName,
//         shop.owner,
//         shop.ownerName,
//         shop.managerName,
//         shop.phone,
//       ]
//         .filter(Boolean)
//         .some((value) => String(value).toLowerCase().includes(search))
//     );
//   }, [shopList, shopSearch]);

//   const updateCompanyField = (field, value) => {
//     setCompanyForm((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const updateShopField = (field, value) => {
//     setShopForm((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleCompanySave = (e) => {
//     e.preventDefault();

//     if (
//       !companyForm.companyName.trim() ||
//       !companyForm.ownerName.trim() ||
//       !companyForm.phone.trim()
//     ) {
//       alert("Company Name, Owner Name aur Phone required hain.");
//       return;
//     }

//     const newCompany = {
//       ...companyForm,
//       id: `company-${Date.now()}`,
//       createdAt: new Date().toISOString(),
//     };

//     const updatedCompanies = [
//       newCompany,
//       ...readStorage(COMPANY_KEY),
//     ];

//     if (!saveStorage(COMPANY_KEY, updatedCompanies)) return;

//     setCompanyList(updatedCompanies);

//     window.dispatchEvent(new Event("smartshop-companies-updated"));

//     setSelectedCompany(newCompany);
//     setCompanySearch(companyName(newCompany));
//     setCompanyDropdownOpen(false);

//     setShopForm({
//       ...emptyShop,
//       companyId: newCompany.id,
//       companyName: newCompany.companyName,
//     });

//     setShowCompanyForm(false);
//     setShowShopForm(false);
//     setCompanyForm(emptyCompany);
//   };

//   const handleCompanySelect = (company) => {
//     setSelectedCompany(company);

//     setShopForm({
//       ...emptyShop,
//       companyId: company.id || company._id || "",
//       companyName: companyName(company),
//     });

//     setCompanySearch(companyName(company));
//     setCompanyDropdownOpen(false);
//     setShowShopForm(false);
//     setEditingShopId(null);
//   };

//   const handleShopType = (type) => {
//     if (!selectedCompany) {
//       alert("Please select a company first.");
//       return;
//     }

//     const name = companyName(selectedCompany);
//     const owner =
//       selectedCompany.ownerName ||
//       selectedCompany.owner ||
//       "";

//     if (type === "yes") {
//       setShopForm({
//         ...emptyShop,
//         shopType: "yes",
//         companyId: selectedCompany.id || selectedCompany._id || "",
//         companyName: name,
//       });
//     } else {
//       setShopForm({
//         ...emptyShop,
//         shopType: "no",
//         companyId: selectedCompany.id || selectedCompany._id || "",
//         companyName: name,
//         name,
//         shopName: name,
//         owner,
//         ownerName: owner,
//         managerName: owner,
//         phone: selectedCompany.phone || "",
//         email: selectedCompany.email || "",
//         gst: selectedCompany.gst || "",
//         address: selectedCompany.address || "",
//         status: selectedCompany.status || "Active",
//       });
//     }

//     setShowShopForm(true);
//   };

//   const closeShopForm = () => {
//     setShowShopForm(false);
//     setSelectedCompany(null);
//     setCompanySearch("");
//     setCompanyDropdownOpen(false);
//     setShopForm(emptyShop);
//     setEditingShopId(null);
//   };

//   const handleShopSave = (e) => {
//     e.preventDefault();

//     if (!selectedCompany) {
//       alert("Please select a company.");
//       return;
//     }

//     if (!shopForm.shopName.trim() || !shopForm.managerName.trim()) {
//       alert("Shop Name aur Shop Manager Name required hain.");
//       return;
//     }

//     const currentShops = readStorage(SHOP_KEY);

//     if (
//       shopForm.shopType === "no" &&
//       currentShops.some(
//         (shop) =>
//           String(shop.companyId) === String(shopForm.companyId) &&
//           String(shop.id || shop._id) !== String(editingShopId)
//       )
//     ) {
//       alert("Is company ka single shop pehle se registered hai.");
//       return;
//     }

//     const oldShop = currentShops.find(
//       (shop) =>
//         String(shop.id || shop._id) === String(editingShopId)
//     );

//     const shopData = {
//       ...shopForm,
//       id: editingShopId || `shop-${Date.now()}`,
//       name: shopForm.shopName,
//       shopName: shopForm.shopName,
//       owner: shopForm.managerName,
//       ownerName: shopForm.managerName,
//       companyId: shopForm.companyId,
//       companyName: shopForm.companyName,
//       multipleShops: shopForm.shopType === "yes",
//       createdAt: editingShopId
//         ? oldShop?.createdAt || new Date().toISOString()
//         : new Date().toISOString(),
//     };

//     const updatedShops = editingShopId
//       ? currentShops.map((shop) =>
//           String(shop.id || shop._id) === String(editingShopId)
//             ? shopData
//             : shop
//         )
//       : [shopData, ...currentShops];

//     if (!saveStorage(SHOP_KEY, updatedShops)) return;

//     setShopList(updatedShops);

//     window.dispatchEvent(new Event("smartshop-shops-updated"));

//     closeShopForm();
//   };

//   const handleEdit = (shop) => {
//     const company = companyList.find(
//       (item) =>
//         String(item.id || item._id) === String(shop.companyId)
//     );

//     const selected = company || {
//       id: shop.companyId,
//       companyName: shop.companyName,
//     };

//     setSelectedCompany(selected);
//     setEditingShopId(shop.id || shop._id);

//     setShopForm({
//       ...emptyShop,
//       ...shop,
//       shopType:
//         shop.shopType || (shop.multipleShops ? "yes" : "no"),
//       shopName: shop.shopName || shop.name || "",
//       managerName:
//         shop.managerName || shop.ownerName || shop.owner || "",
//     });

//     setCompanySearch(shop.companyName || "");
//     setCompanyDropdownOpen(false);
//     setShowShopForm(true);
//   };

//   const handleDelete = (id) => {
//     if (!window.confirm("Are you sure you want to delete this shop?")) {
//       return;
//     }

//     const updatedShops = shopList.filter(
//       (shop) => String(shop.id || shop._id) !== String(id)
//     );

//     if (!saveStorage(SHOP_KEY, updatedShops)) return;

//     setShopList(updatedShops);

//     window.dispatchEvent(new Event("smartshop-shops-updated"));
//   };

//   return (
//     <div style={{ padding: "22px", color: "#202938" }}>
//       <style>{`
//         .sm-topbar {
//           display:flex;
//           align-items:center;
//           justify-content:space-between;
//           flex-wrap:wrap;
//           gap:14px;
//           margin-bottom:22px;
//         }
//         .sm-primary {
//           display:flex;
//           align-items:center;
//           justify-content:center;
//           gap:8px;
//           padding:11px 17px;
//           background:#f28c28;
//           color:white;
//           border:0;
//           border-radius:8px;
//           font-weight:600;
//           cursor:pointer;
//         }
//         .sm-primary:disabled {
//           cursor:not-allowed;
//           opacity:.5;
//         }
//         .sm-secondary {
//           padding:10px 17px;
//           border:1px solid #dfe3eb;
//           background:white;
//           border-radius:8px;
//           cursor:pointer;
//         }
//         .sm-grid {
//           display:grid;
//           grid-template-columns:repeat(2,minmax(0,1fr));
//           gap:16px;
//         }
//         .sm-card {
//           background:white;
//           border:1px solid #e8edf3;
//           border-radius:12px;
//           padding:20px;
//           margin-bottom:22px;
//           box-shadow:0 3px 12px rgba(15,23,42,.035);
//         }
//         .sm-table-wrap {
//           overflow-x:auto;
//           border:1px solid #edf0f4;
//           border-radius:12px;
//           background:white;
//         }
//         .sm-table {
//           width:100%;
//           min-width:760px;
//           border-collapse:collapse;
//         }
//         .sm-table th,
//         .sm-table td {
//           padding:14px 15px;
//           text-align:left;
//           border-bottom:1px solid #edf0f4;
//           font-size:13px;
//         }
//         .sm-table th {
//           color:#64748b;
//           background:#f8fafc;
//         }
//         .sm-dropdown {
//           position:absolute;
//           top:calc(100% + 5px);
//           left:0;
//           right:0;
//           background:white;
//           border:1px solid #dfe3eb;
//           border-radius:9px;
//           box-shadow:0 8px 20px rgba(15,23,42,.12);
//           z-index:1000;
//           max-height:230px;
//           overflow-y:auto;
//         }
//         .sm-dropdown-item {
//           width:100%;
//           display:flex;
//           justify-content:space-between;
//           align-items:center;
//           padding:12px;
//           border:0;
//           border-bottom:1px solid #f0f0f0;
//           background:white;
//           text-align:left;
//           color:#202938;
//           cursor:pointer;
//         }
//         .sm-dropdown-item:hover {
//           background:#fff7ed;
//         }
//         @media(max-width:650px) {
//           .sm-grid {
//             grid-template-columns:1fr;
//           }
//         }
//       `}</style>

//       <div className="sm-topbar">
//         <div>
//           <h2 style={{ margin: 0, fontSize: "23px", fontWeight: 700 }}>
//             Shop Management
//           </h2>
//           <p style={{ margin: "6px 0 0", color: "#7b8494", fontSize: "13px" }}>
//             Add and manage companies and their shops
//           </p>
//         </div>

//         <button
//           className="sm-primary"
//           onClick={() => {
//             setCompanyForm(emptyCompany);
//             setShowCompanyForm(true);
//             setShowShopForm(false);
//             setSelectedCompany(null);
//             setCompanySearch("");
//             setCompanyDropdownOpen(false);
//           }}
//         >
//           <Plus size={18} /> Add New Company
//         </button>
//       </div>

//       {showCompanyForm && (
//         <div className="sm-card">
//           <div style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "20px",
//           }}>
//             <h3 style={{ margin: 0, fontSize: "18px" }}>
//               Register New Company
//             </h3>

//             <button
//               className="sm-secondary"
//               type="button"
//               onClick={() => setShowCompanyForm(false)}
//             >
//               <X size={17} />
//             </button>
//           </div>

//           <form onSubmit={handleCompanySave}>
//             <div className="sm-grid">
//               <FormField label="Company Name" name="companyName" value={companyForm.companyName} onChange={updateCompanyField} required />
//               <FormField label="Owner Name" name="ownerName" value={companyForm.ownerName} onChange={updateCompanyField} required />
//               <FormField label="Phone Number" name="phone" value={companyForm.phone} onChange={updateCompanyField} required />
//               <FormField label="Email Address" name="email" type="email" value={companyForm.email} onChange={updateCompanyField} />
//               <FormField label="GST Number" name="gst" value={companyForm.gst} onChange={updateCompanyField} />

//               <div>
//                 <label style={labelStyle}>Status</label>
//                 <select
//                   style={inputStyle}
//                   value={companyForm.status}
//                   onChange={(e) => updateCompanyField("status", e.target.value)}
//                 >
//                   <option value="Active">Active</option>
//                   <option value="Pending">Pending</option>
//                   <option value="Inactive">Inactive</option>
//                 </select>
//               </div>

//               <div style={{ gridColumn: "1 / -1" }}>
//                 <FormTextarea
//                   label="Address"
//                   value={companyForm.address}
//                   onChange={(e) => updateCompanyField("address", e.target.value)}
//                   placeholder="Enter company address"
//                 />
//               </div>
//             </div>

//             <div style={{
//               display: "flex",
//               justifyContent: "flex-end",
//               gap: "10px",
//               marginTop: "20px",
//             }}>
//               <button type="button" className="sm-secondary" onClick={() => setShowCompanyForm(false)}>
//                 Cancel
//               </button>
//               <button type="submit" className="sm-primary">
//                 <CheckCircle size={17} /> Save Company
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {!showCompanyForm && (
//         <div className="sm-card">
//           <h3 style={{ margin: "0 0 15px", fontSize: "17px" }}>
//             Does your company have multiple shops?
//           </h3>

//           <div style={{ marginBottom: "20px" }}>
//             <label style={labelStyle}>
//               <Building2 size={15} style={{ verticalAlign: "middle", marginRight: "6px" }} />
//               Select Company
//             </label>

//             <div style={{ position: "relative" }}>
//               <Search size={17} style={{
//                 position: "absolute",
//                 left: "12px",
//                 top: "12px",
//                 color: "#94a3b8",
//                 pointerEvents: "none",
//               }} />

//               <input
//                 type="text"
//                 style={{
//                   ...inputStyle,
//                   paddingLeft: "38px",
//                   paddingRight: "38px",
//                 }}
//                 value={companySearch}
//                 placeholder="Select or type company name..."
//                 autoComplete="off"
//                 onFocus={() => setCompanyDropdownOpen(true)}
//                 onChange={(e) => {
//                   setCompanySearch(e.target.value);
//                   setSelectedCompany(null);
//                   setShowShopForm(false);
//                   setShopForm(emptyShop);
//                   setCompanyDropdownOpen(true);
//                 }}
//               />

//               <button
//                 type="button"
//                 onClick={() => setCompanyDropdownOpen((prev) => !prev)}
//                 style={{
//                   position: "absolute",
//                   right: "10px",
//                   top: "10px",
//                   border: 0,
//                   background: "transparent",
//                   cursor: "pointer",
//                   color: "#64748b",
//                 }}
//               >
//                 <ChevronDown size={19} />
//               </button>

//               {companyDropdownOpen && (
//                 <div className="sm-dropdown">
//                   {visibleCompanies.map((company, index) => {
//                     const id = companyId(company, index);
//                     const selected =
//                       selectedCompany &&
//                       companyId(selectedCompany) === id;

//                     return (
//                       <button
//                         type="button"
//                         key={id}
//                         className="sm-dropdown-item"
//                         onMouseDown={(e) => e.preventDefault()}
//                         onClick={() => handleCompanySelect(company)}
//                       >
//                         <span>
//                           <Building2 size={15} style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                           {companyName(company)}
//                         </span>

//                         {selected && <CheckCircle size={16} color="#16a34a" />}
//                       </button>
//                     );
//                   })}

//                   {visibleCompanies.length === 0 && (
//                     <p style={{
//                       padding: "12px",
//                       margin: 0,
//                       fontSize: "13px",
//                       color: "#777",
//                     }}>
//                       No company found.
//                     </p>
//                   )}
//                 </div>
//               )}
//             </div>

//             {!companySearch.trim() && sortedCompanies.length > 5 && (
//               <p style={{
//                 color: "#8490a1",
//                 fontSize: "12px",
//                 marginTop: "8px",
//               }}>
//                 Showing latest 5 companies. Type to search other companies.
//               </p>
//             )}
//           </div>

//           {selectedCompany && (
//             <div style={{
//               marginBottom: "18px",
//               padding: "12px",
//               background: "#fff7ed",
//               color: "#9a5414",
//               borderRadius: "8px",
//               fontSize: "13px",
//             }}>
//               Selected Company: <strong>{companyName(selectedCompany)}</strong>
//             </div>
//           )}

//           <div style={{ marginBottom: "18px" }}>
//             <p style={{ fontSize: "13px", fontWeight: 600, marginBottom: "10px" }}>
//               Does your company have multiple shops?
//             </p>

//             <div style={{ display: "flex", gap: "12px" }}>
//               <button
//                 type="button"
//                 className="sm-primary"
//                 disabled={!selectedCompany}
//                 onClick={() => handleShopType("yes")}
//                 style={{
//                   background: shopForm.shopType === "yes" ? "#ea7b16" : "#64748b",
//                 }}
//               >
//                 YES
//               </button>

//               <button
//                 type="button"
//                 className="sm-primary"
//                 disabled={!selectedCompany}
//                 onClick={() => handleShopType("no")}
//                 style={{
//                   background: shopForm.shopType === "no" ? "#ea7b16" : "#64748b",
//                 }}
//               >
//                 NO
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {showShopForm && selectedCompany && shopForm.shopType && (
//         <div className="sm-card">
//           <div style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "20px",
//             gap: "10px",
//           }}>
//             <div>
//               <h3 style={{ margin: 0, fontSize: "18px" }}>
//                 {editingShopId ? "Edit Shop Details" : "Shop Details"}
//               </h3>
//               <p style={{
//                 color: "#7b8494",
//                 fontSize: "13px",
//                 margin: "5px 0 0",
//               }}>
//                 {shopForm.shopType === "yes"
//                   ? "Multiple Shops – enter separate shop details"
//                   : "Single Shop – company details are auto-filled"}
//               </p>
//             </div>

//             <button type="button" className="sm-secondary" onClick={closeShopForm}>
//               <X size={17} />
//             </button>
//           </div>

//           <form onSubmit={handleShopSave}>
//             <div className="sm-grid">
//               <FormField label="Company Name" name="companyName" value={shopForm.companyName} onChange={updateShopField} required />

//               {shopForm.shopType === "no" && (
//                 <FormField label="Owner Name" name="ownerName" value={shopForm.ownerName} onChange={updateShopField} required />
//               )}

//               <FormField label="Shop Name" name="shopName" value={shopForm.shopName} onChange={updateShopField} required />
//               <FormField label="Shop Manager Name" name="managerName" value={shopForm.managerName} onChange={updateShopField} required />
//               <FormField label="Phone Number" name="phone" value={shopForm.phone} onChange={updateShopField} />
//               <FormField label="Email Address" name="email" type="email" value={shopForm.email} onChange={updateShopField} />
//               <FormField label="GST Number" name="gst" value={shopForm.gst} onChange={updateShopField} />

//               <div>
//                 <label style={labelStyle}>Status</label>
//                 <select
//                   style={inputStyle}
//                   value={shopForm.status}
//                   onChange={(e) => updateShopField("status", e.target.value)}
//                 >
//                   <option value="Active">Active</option>
//                   <option value="Inactive">Inactive</option>
//                 </select>
//               </div>

//               <div style={{ gridColumn: "1 / -1" }}>
//                 <FormTextarea
//                   label="Address"
//                   value={shopForm.address}
//                   onChange={(e) => updateShopField("address", e.target.value)}
//                   placeholder="Enter shop address"
//                 />
//               </div>
//             </div>

//             <div style={{
//               display: "flex",
//               justifyContent: "flex-end",
//               gap: "10px",
//               marginTop: "22px",
//             }}>
//               <button type="button" className="sm-secondary" onClick={closeShopForm}>
//                 Cancel
//               </button>
//               <button type="submit" className="sm-primary">
//                 <CheckCircle size={17} />
//                 {editingShopId ? "Update Shop" : "Save Shop"}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       <div style={{
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "space-between",
//         gap: "12px",
//         flexWrap: "wrap",
//         marginBottom: "15px",
//       }}>
//         <h3 style={{ margin: 0, fontSize: "17px" }}>
//           Registered Shops ({shopList.length})
//         </h3>

//         <div style={{ position: "relative", width: "260px", maxWidth: "100%" }}>
//           <Search size={16} style={{
//             position: "absolute",
//             left: "11px",
//             top: "12px",
//             color: "#94a3b8",
//           }} />

//           <input
//             style={{ ...inputStyle, paddingLeft: "35px" }}
//             value={shopSearch}
//             onChange={(e) => setShopSearch(e.target.value)}
//             placeholder="Search shops..."
//           />
//         </div>
//       </div>

//       <div className="sm-table-wrap">
//         <table className="sm-table">
//           <thead>
//             <tr>
//               <th>Shop Name</th>
//               <th>Company Name</th>
//               <th>Manager Name</th>
//               <th>Phone</th>
//               <th>Shop Type</th>
//               <th>Status</th>
//               <th>Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredShops.map((shop, index) => (
//               <tr key={shop.id || shop._id || index}>
//                 <td style={{ fontWeight: 600 }}>
//                   {shop.shopName || shop.name}
//                 </td>
//                 <td>{shop.companyName || "-"}</td>
//                 <td>
//                   {shop.managerName || shop.ownerName || shop.owner || "-"}
//                 </td>
//                 <td>{shop.phone || "-"}</td>
//                 <td>
//                   {shop.shopType === "yes" || shop.multipleShops
//                     ? "Multiple"
//                     : "Single"}
//                 </td>
//                 <td>
//                   <span style={{
//                     color: shop.status === "Inactive" ? "#dc2626" : "#15803d",
//                     background: shop.status === "Inactive" ? "#fef2f2" : "#f0fdf4",
//                     padding: "5px 9px",
//                     borderRadius: "20px",
//                     fontSize: "12px",
//                     fontWeight: 600,
//                   }}>
//                     {shop.status || "Active"}
//                   </span>
//                 </td>
//                 <td>
//                   <button
//                     type="button"
//                     title="Edit"
//                     onClick={() => handleEdit(shop)}
//                     style={{
//                       border: 0,
//                       padding: "8px",
//                       borderRadius: "7px",
//                       cursor: "pointer",
//                       background: "#f1f5f9",
//                       marginRight: "6px",
//                     }}
//                   >
//                     <Pencil size={15} />
//                   </button>

//                   <button
//                     type="button"
//                     title="Delete"
//                     onClick={() => handleDelete(shop.id || shop._id)}
//                     style={{
//                       border: 0,
//                       padding: "8px",
//                       borderRadius: "7px",
//                       cursor: "pointer",
//                       background: "#fef2f2",
//                       color: "#dc2626",
//                     }}
//                   >
//                     <Trash2 size={15} />
//                   </button>
//                 </td>
//               </tr>
//             ))}

//             {filteredShops.length === 0 && (
//               <tr>
//                 <td colSpan="7" style={{
//                   textAlign: "center",
//                   padding: "35px",
//                   color: "#94a3b8",
//                 }}>
//                   <Store size={25} style={{
//                     display: "block",
//                     margin: "0 auto 8px",
//                   }} />
//                   No shops registered yet.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }





import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  X,
  Building2,
  Store,
  CheckCircle,
  ChevronDown,
  Settings2,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

const COMPANY_KEY = "smartshop_registered_companies";
const SHOP_KEY = "smartshop_registered_shops";

// FEATURE LIST
const FEATURE_OPTIONS = [
  {
    id: "dashboard",
    name: "Dashboard",
    description: "Business overview and statistics",
  },
  {
    id: "inventory",
    name: "Inventory Management",
    description: "Manage products and stock",
  },
  {
    id: "pos",
    name: "POS System",
    description: "Manage shop sales",
  },
  {
    id: "billing",
    name: "Billing Management",
    description: "Create invoices and bills",
  },
  {
    id: "payments",
    name: "Payment Management",
    description: "Manage payment transactions",
  },
  {
    id: "customers",
    name: "Customer Management",
    description: "Manage customer records",
  },
  {
    id: "users",
    name: "User Management",
    description: "Manage staff and roles",
  },
  {
    id: "reports",
    name: "Reports & Analytics",
    description: "View business reports",
  },
  {
    id: "gst",
    name: "GST Management",
    description: "Manage GST records",
  },
];

const readStorage = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const saveStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(error);
    alert("Data save nahi ho paya.");
    return false;
  }
};

const companyName = (company) =>
  company?.companyName || company?.name || "";

const companyId = (company, index = 0) =>
  String(company?.id || company?._id || `company-${index}`);

const emptyCompany = {
  companyName: "",
  ownerName: "",
  phone: "",
  email: "",
  gst: "",
  address: "",
  status: "Active",
};

const emptyShop = {
  shopType: "",
  companyId: "",
  companyName: "",
  name: "",
  shopName: "",
  owner: "",
  ownerName: "",
  managerName: "",
  phone: "",
  email: "",
  gst: "",
  address: "",
  status: "Active",
};

// REUSABLE FORM FIELD
function FormField({
  label,
  name,
  value,
  onChange,
  required = false,
  type = "text",
  placeholder,
}) {
  return (
    <div>
      <label style={labelStyle}>
        {label} {required && <span style={{ color: "#dc2626" }}>*</span>}
      </label>

      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(name, e.target.value)}
        required={required}
        placeholder={placeholder || `Enter ${label}`}
        style={inputStyle}
      />
    </div>
  );
}

// REUSABLE TEXTAREA
function FormTextarea({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>

      <textarea
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder || `Enter ${label}`}
        style={{
          ...inputStyle,
          minHeight: "75px",
          resize: "vertical",
        }}
      />
    </div>
  );
}

// COMMON STYLES
const inputStyle = {
  width: "100%",
  padding: "11px 13px",
  border: "1px solid #dfe3eb",
  borderRadius: "8px",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
  backgroundColor: "#ffffff",
  color: "#202938",
  caretColor: "#202938",
  opacity: 1,
  WebkitTextFillColor: "#202938",
};

const labelStyle = {
  display: "block",
  marginBottom: "7px",
  fontSize: "13px",
  fontWeight: 600,
  color: "#374151",
};

export default function ShopManagement() {
  const [companyList, setCompanyList] = useState(() =>
    readStorage(COMPANY_KEY)
  );

  const [shopList, setShopList] = useState(() =>
    readStorage(SHOP_KEY)
  );

  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [companyForm, setCompanyForm] = useState(emptyCompany);

  const [showShopForm, setShowShopForm] = useState(false);
  const [shopForm, setShopForm] = useState(emptyShop);

  const [companySearch, setCompanySearch] = useState("");
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [shopSearch, setShopSearch] = useState("");

  const [selectedCompany, setSelectedCompany] = useState(null);
  const [editingShopId, setEditingShopId] = useState(null);

  // FEATURE MANAGEMENT STATES
  const [featureCompany, setFeatureCompany] = useState(null);
  const [featureSettings, setFeatureSettings] = useState({});

  // REFRESH DATA
  useEffect(() => {
    const refreshCompanies = () => {
      setCompanyList(readStorage(COMPANY_KEY));
    };

    const refreshShops = () => {
      setShopList(readStorage(SHOP_KEY));
    };

    window.addEventListener("storage", refreshCompanies);
    window.addEventListener("smartshop-companies-updated", refreshCompanies);
    window.addEventListener("smartshop-shops-updated", refreshShops);

    return () => {
      window.removeEventListener("storage", refreshCompanies);
      window.removeEventListener(
        "smartshop-companies-updated",
        refreshCompanies
      );
      window.removeEventListener("smartshop-shops-updated", refreshShops);
    };
  }, []);

  // SORT COMPANIES
  const sortedCompanies = useMemo(() => {
    return [...companyList].sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    );
  }, [companyList]);

  // COMPANY SEARCH
  const visibleCompanies = useMemo(() => {
    const search = companySearch.trim().toLowerCase();

    if (!search) return sortedCompanies.slice(0, 5);

    return sortedCompanies.filter((company) =>
      companyName(company).toLowerCase().includes(search)
    );
  }, [sortedCompanies, companySearch]);

  // SHOP SEARCH
  const filteredShops = useMemo(() => {
    const search = shopSearch.trim().toLowerCase();

    if (!search) return shopList;

    return shopList.filter((shop) =>
      [
        shop.shopName,
        shop.name,
        shop.companyName,
        shop.owner,
        shop.ownerName,
        shop.managerName,
        shop.phone,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(search))
    );
  }, [shopList, shopSearch]);

  // UPDATE COMPANY FORM
  const updateCompanyField = (field, value) => {
    setCompanyForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // UPDATE SHOP FORM
  const updateShopField = (field, value) => {
    setShopForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // SAVE COMPANY
  const handleCompanySave = (e) => {
    e.preventDefault();

    if (
      !companyForm.companyName.trim() ||
      !companyForm.ownerName.trim() ||
      !companyForm.phone.trim()
    ) {
      alert("Company Name, Owner Name aur Phone required hain.");
      return;
    }

    const newCompany = {
      ...companyForm,
      id: `company-${Date.now()}`,
      createdAt: new Date().toISOString(),
      featureSettings: {},
    };

    const updatedCompanies = [
      newCompany,
      ...readStorage(COMPANY_KEY),
    ];

    if (!saveStorage(COMPANY_KEY, updatedCompanies)) return;

    setCompanyList(updatedCompanies);

    window.dispatchEvent(new Event("smartshop-companies-updated"));

    setSelectedCompany(newCompany);
    setCompanySearch(companyName(newCompany));
    setCompanyDropdownOpen(false);

    setShopForm({
      ...emptyShop,
      companyId: newCompany.id,
      companyName: newCompany.companyName,
    });

    setShowCompanyForm(false);
    setShowShopForm(false);
    setCompanyForm(emptyCompany);
  };

  // SELECT COMPANY
  const handleCompanySelect = (company) => {
    setSelectedCompany(company);

    setShopForm({
      ...emptyShop,
      companyId: company.id || company._id || "",
      companyName: companyName(company),
    });

    setCompanySearch(companyName(company));
    setCompanyDropdownOpen(false);
    setShowShopForm(false);
    setEditingShopId(null);
  };

  // SINGLE / MULTIPLE SHOP SELECTION
  const handleShopType = (type) => {
    if (!selectedCompany) {
      alert("Please select a company first.");
      return;
    }

    const name = companyName(selectedCompany);

    const owner =
      selectedCompany.ownerName ||
      selectedCompany.owner ||
      "";

    if (type === "yes") {
      setShopForm({
        ...emptyShop,
        shopType: "yes",
        companyId: selectedCompany.id || selectedCompany._id || "",
        companyName: name,
      });
    } else {
      setShopForm({
        ...emptyShop,
        shopType: "no",
        companyId: selectedCompany.id || selectedCompany._id || "",
        companyName: name,
        name,
        shopName: name,
        owner,
        ownerName: owner,
        managerName: owner,
        phone: selectedCompany.phone || "",
        email: selectedCompany.email || "",
        gst: selectedCompany.gst || "",
        address: selectedCompany.address || "",
        status: selectedCompany.status || "Active",
      });
    }

    setShowShopForm(true);
  };

  // CLOSE SHOP FORM
  const closeShopForm = () => {
    setShowShopForm(false);
    setSelectedCompany(null);
    setCompanySearch("");
    setCompanyDropdownOpen(false);
    setShopForm(emptyShop);
    setEditingShopId(null);
  };

  // SAVE SHOP
  const handleShopSave = (e) => {
    e.preventDefault();

    if (!selectedCompany) {
      alert("Please select a company.");
      return;
    }

    if (!shopForm.shopName.trim() || !shopForm.managerName.trim()) {
      alert("Shop Name aur Shop Manager Name required hain.");
      return;
    }

    const currentShops = readStorage(SHOP_KEY);

    if (
      shopForm.shopType === "no" &&
      currentShops.some(
        (shop) =>
          String(shop.companyId) === String(shopForm.companyId) &&
          String(shop.id || shop._id) !== String(editingShopId)
      )
    ) {
      alert("Is company ka single shop pehle se registered hai.");
      return;
    }

    const oldShop = currentShops.find(
      (shop) =>
        String(shop.id || shop._id) === String(editingShopId)
    );

    const shopData = {
      ...shopForm,
      id: editingShopId || `shop-${Date.now()}`,
      name: shopForm.shopName,
      shopName: shopForm.shopName,
      owner: shopForm.managerName,
      ownerName: shopForm.managerName,
      companyId: shopForm.companyId,
      companyName: shopForm.companyName,
      multipleShops: shopForm.shopType === "yes",
      createdAt: editingShopId
        ? oldShop?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
    };

    const updatedShops = editingShopId
      ? currentShops.map((shop) =>
          String(shop.id || shop._id) === String(editingShopId)
            ? shopData
            : shop
        )
      : [shopData, ...currentShops];

    if (!saveStorage(SHOP_KEY, updatedShops)) return;

    setShopList(updatedShops);

    window.dispatchEvent(new Event("smartshop-shops-updated"));

    closeShopForm();
  };

  // EDIT SHOP
  const handleEdit = (shop) => {
    const company = companyList.find(
      (item) =>
        String(item.id || item._id) === String(shop.companyId)
    );

    const selected = company || {
      id: shop.companyId,
      companyName: shop.companyName,
    };

    setSelectedCompany(selected);
    setEditingShopId(shop.id || shop._id);

    setShopForm({
      ...emptyShop,
      ...shop,
      shopType:
        shop.shopType || (shop.multipleShops ? "yes" : "no"),
      shopName: shop.shopName || shop.name || "",
      managerName:
        shop.managerName || shop.ownerName || shop.owner || "",
    });

    setCompanySearch(shop.companyName || "");
    setCompanyDropdownOpen(false);
    setShowShopForm(true);
  };

  // DELETE SHOP
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this shop?")) {
      return;
    }

    const updatedShops = shopList.filter(
      (shop) => String(shop.id || shop._id) !== String(id)
    );

    if (!saveStorage(SHOP_KEY, updatedShops)) return;

    setShopList(updatedShops);

    window.dispatchEvent(new Event("smartshop-shops-updated"));
  };

  // OPEN COMPANY FEATURES
  

const handleOpenFeatures = (shop) => {
  const company = companyList.find((item) => {
    const sameId =
      String(item.id || item._id || "") ===
      String(shop.companyId || "");

    const sameName =
      companyName(item).trim().toLowerCase() ===
      String(shop.companyName || "").trim().toLowerCase();

    return sameId || sameName;
  });

  if (!company) {
    alert("Company not found. Please check company details.");
    return;
  }

  const savedSettings = company.featureSettings || {};

  const settings = {};

  FEATURE_OPTIONS.forEach((feature) => {
    settings[feature.id] = savedSettings[feature.id] ?? false;
  });

  setFeatureCompany(company);
  setFeatureSettings(settings);
};


  // ENABLE / DISABLE FEATURE
  const handleFeatureToggle = (featureId) => {
    setFeatureSettings((prev) => ({
      ...prev,
      [featureId]: !prev[featureId],
    }));
  };

  // SAVE COMPANY FEATURES
  const handleSaveFeatures = () => {
    if (!featureCompany) return;

    const enabledCount = Object.values(featureSettings).filter(
      Boolean
    ).length;

    const disabledCount = FEATURE_OPTIONS.length - enabledCount;

    const message = `
Company: ${companyName(featureCompany)}

Enabled Features: ${enabledCount}
Disabled Features: ${disabledCount}

Kya aap ye settings confirm karna chahte hain?
    `;

    if (!window.confirm(message)) return;

    const latestCompanies = readStorage(COMPANY_KEY);

    const selectedId = String(
      featureCompany.id || featureCompany._id
    );

    const updatedCompanies = latestCompanies.map((company) => {
      const id = String(company.id || company._id);

      if (id === selectedId) {
        return {
          ...company,
          featureSettings: { ...featureSettings },
        };
      }

      return company;
    });

    if (!saveStorage(COMPANY_KEY, updatedCompanies)) return;

    setCompanyList(updatedCompanies);

    window.dispatchEvent(new Event("smartshop-companies-updated"));

    setFeatureCompany(null);

    alert("Company features updated successfully!");
  };

  const enabledFeatureCount = Object.values(featureSettings).filter(
    Boolean
  ).length;

  return (
    <div style={{ padding: "22px", color: "#202938" }}>
      <style>{`
        .sm-topbar {
          display:flex;
          align-items:center;
          justify-content:space-between;
          flex-wrap:wrap;
          gap:14px;
          margin-bottom:22px;
        }

        .sm-primary {
          display:flex;
          align-items:center;
          justify-content:center;
          gap:8px;
          padding:11px 17px;
          background:#f28c28;
          color:white;
          border:0;
          border-radius:8px;
          font-weight:600;
          cursor:pointer;
        }

        .sm-primary:disabled {
          cursor:not-allowed;
          opacity:.5;
        }

        .sm-secondary {
          padding:10px 17px;
          border:1px solid #dfe3eb;
          background:white;
          border-radius:8px;
          cursor:pointer;
        }

        .sm-grid {
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:16px;
        }

        .sm-card {
          background:white;
          border:1px solid #e8edf3;
          border-radius:12px;
          padding:20px;
          margin-bottom:22px;
          box-shadow:0 3px 12px rgba(15,23,42,.035);
        }

        .sm-table-wrap {
          overflow-x:auto;
          border:1px solid #edf0f4;
          border-radius:12px;
          background:white;
        }

        .sm-table {
          width:100%;
          min-width:760px;
          border-collapse:collapse;
        }

        .sm-table th,
        .sm-table td {
          padding:14px 15px;
          text-align:left;
          border-bottom:1px solid #edf0f4;
          font-size:13px;
        }

        .sm-table th {
          color:#64748b;
          background:#f8fafc;
        }

        .sm-dropdown {
          position:absolute;
          top:calc(100% + 5px);
          left:0;
          right:0;
          background:white;
          border:1px solid #dfe3eb;
          border-radius:9px;
          box-shadow:0 8px 20px rgba(15,23,42,.12);
          z-index:1000;
          max-height:230px;
          overflow-y:auto;
        }

        .sm-dropdown-item {
          width:100%;
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:12px;
          border:0;
          border-bottom:1px solid #f0f0f0;
          background:white;
          text-align:left;
          color:#202938;
          cursor:pointer;
        }

        .sm-dropdown-item:hover {
          background:#fff7ed;
        }

        .sm-manage-btn {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          gap:5px;
          padding:8px 10px;
          border:0;
          border-radius:7px;
          cursor:pointer;
          background:#fff7ed;
          color:#ea7b16;
          font-size:12px;
          font-weight:600;
          white-space:nowrap;
        }

        .sm-manage-btn:hover {
          background:#ffedd5;
        }

        .sm-feature-row {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:15px;
          padding:15px;
          border:1px solid #edf0f4;
          border-radius:10px;
          margin-bottom:10px;
          background:#ffffff;
        }

        .sm-feature-toggle {
          display:flex;
          align-items:center;
          gap:6px;
          border:0;
          border-radius:7px;
          padding:8px 11px;
          cursor:pointer;
          font-size:12px;
          font-weight:700;
          white-space:nowrap;
        }

        .sm-feature-modal {
          position:fixed;
          inset:0;
          z-index:9999;
          background:rgba(15,23,42,.55);
          display:flex;
          align-items:center;
          justify-content:center;
          padding:18px;
        }

        .sm-feature-content {
          width:100%;
          max-width:650px;
          max-height:90vh;
          overflow-y:auto;
          background:white;
          border-radius:15px;
          padding:22px;
          box-shadow:0 20px 60px rgba(0,0,0,.2);
        }

        @media(max-width:650px) {
          .sm-grid {
            grid-template-columns:1fr;
          }

          .sm-feature-row {
            align-items:flex-start;
          }

          .sm-feature-content {
            padding:16px;
          }
        }
      `}</style>

      {/* PAGE HEADER */}
      <div className="sm-topbar">
        <div>
          <h2 style={{ margin: 0, fontSize: "23px", fontWeight: 700 }}>
            Shop Management
          </h2>

          <p style={{ margin: "6px 0 0", color: "#7b8494", fontSize: "13px" }}>
            Add and manage companies and their shops
          </p>
        </div>

        <button
          className="sm-primary"
          onClick={() => {
            setCompanyForm(emptyCompany);
            setShowCompanyForm(true);
            setShowShopForm(false);
            setSelectedCompany(null);
            setCompanySearch("");
            setCompanyDropdownOpen(false);
          }}
        >
          <Plus size={18} />
          Add New Company
        </button>
      </div>

      {/* COMPANY REGISTRATION FORM */}
      {showCompanyForm && (
        <div className="sm-card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h3 style={{ margin: 0, fontSize: "18px" }}>
              Register New Company
            </h3>

            <button
              className="sm-secondary"
              type="button"
              onClick={() => setShowCompanyForm(false)}
            >
              <X size={17} />
            </button>
          </div>

          <form onSubmit={handleCompanySave}>
            <div className="sm-grid">
              <FormField
                label="Company Name"
                name="companyName"
                value={companyForm.companyName}
                onChange={updateCompanyField}
                required
              />

              <FormField
                label="Owner Name"
                name="ownerName"
                value={companyForm.ownerName}
                onChange={updateCompanyField}
                required
              />

              <FormField
                label="Phone Number"
                name="phone"
                value={companyForm.phone}
                onChange={updateCompanyField}
                required
              />

              <FormField
                label="Email Address"
                name="email"
                type="email"
                value={companyForm.email}
                onChange={updateCompanyField}
              />

              <FormField
                label="GST Number"
                name="gst"
                value={companyForm.gst}
                onChange={updateCompanyField}
              />

              <div>
                <label style={labelStyle}>Status</label>

                <select
                  style={inputStyle}
                  value={companyForm.status}
                  onChange={(e) =>
                    updateCompanyField("status", e.target.value)
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <FormTextarea
                  label="Address"
                  value={companyForm.address}
                  onChange={(e) =>
                    updateCompanyField("address", e.target.value)
                  }
                  placeholder="Enter company address"
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "20px",
              }}
            >
              <button
                type="button"
                className="sm-secondary"
                onClick={() => setShowCompanyForm(false)}
              >
                Cancel
              </button>

              <button type="submit" className="sm-primary">
                <CheckCircle size={17} />
                Save Company
              </button>
            </div>
          </form>
        </div>
      )}

      {/* COMPANY SELECTION */}
      {!showCompanyForm && (
        <div className="sm-card">
          <h3 style={{ margin: "0 0 15px", fontSize: "17px" }}>
            Does your company have multiple shops?
          </h3>

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>
              <Building2
                size={15}
                style={{ verticalAlign: "middle", marginRight: "6px" }}
              />
              Select Company
            </label>

            <div style={{ position: "relative" }}>
              <Search
                size={17}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "12px",
                  color: "#94a3b8",
                  pointerEvents: "none",
                }}
              />

              <input
                type="text"
                style={{
                  ...inputStyle,
                  paddingLeft: "38px",
                  paddingRight: "38px",
                }}
                value={companySearch}
                placeholder="Select or type company name..."
                autoComplete="off"
                onFocus={() => setCompanyDropdownOpen(true)}
                onChange={(e) => {
                  setCompanySearch(e.target.value);
                  setSelectedCompany(null);
                  setShowShopForm(false);
                  setShopForm(emptyShop);
                  setCompanyDropdownOpen(true);
                }}
              />

              <button
                type="button"
                onClick={() =>
                  setCompanyDropdownOpen((prev) => !prev)
                }
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "10px",
                  border: 0,
                  background: "transparent",
                  cursor: "pointer",
                  color: "#64748b",
                }}
              >
                <ChevronDown size={19} />
              </button>

              {companyDropdownOpen && (
                <div className="sm-dropdown">
                  {visibleCompanies.map((company, index) => {
                    const id = companyId(company, index);

                    const selected =
                      selectedCompany &&
                      companyId(selectedCompany) === id;

                    return (
                      <button
                        type="button"
                        key={id}
                        className="sm-dropdown-item"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => handleCompanySelect(company)}
                      >
                        <span>
                          <Building2
                            size={15}
                            style={{
                              verticalAlign: "middle",
                              marginRight: "8px",
                            }}
                          />
                          {companyName(company)}
                        </span>

                        {selected && (
                          <CheckCircle size={16} color="#16a34a" />
                        )}
                      </button>
                    );
                  })}

                  {visibleCompanies.length === 0 && (
                    <p
                      style={{
                        padding: "12px",
                        margin: 0,
                        fontSize: "13px",
                        color: "#777",
                      }}
                    >
                      No company found.
                    </p>
                  )}
                </div>
              )}
            </div>

            {!companySearch.trim() && sortedCompanies.length > 5 && (
              <p
                style={{
                  color: "#8490a1",
                  fontSize: "12px",
                  marginTop: "8px",
                }}
              >
                Showing latest 5 companies. Type to search other companies.
              </p>
            )}
          </div>

          {selectedCompany && (
            <div
              style={{
                marginBottom: "18px",
                padding: "12px",
                background: "#fff7ed",
                color: "#9a5414",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            >
              Selected Company:{" "}
              <strong>{companyName(selectedCompany)}</strong>
            </div>
          )}

          <div style={{ marginBottom: "18px" }}>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "10px",
              }}
            >
              Does your company have multiple shops?
            </p>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                type="button"
                className="sm-primary"
                disabled={!selectedCompany}
                onClick={() => handleShopType("yes")}
                style={{
                  background:
                    shopForm.shopType === "yes" ? "#ea7b16" : "#64748b",
                }}
              >
                YES
              </button>

              <button
                type="button"
                className="sm-primary"
                disabled={!selectedCompany}
                onClick={() => handleShopType("no")}
                style={{
                  background:
                    shopForm.shopType === "no" ? "#ea7b16" : "#64748b",
                }}
              >
                NO
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SHOP FORM */}
      {showShopForm && selectedCompany && shopForm.shopType && (
        <div className="sm-card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              gap: "10px",
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: "18px" }}>
                {editingShopId ? "Edit Shop Details" : "Shop Details"}
              </h3>

              <p
                style={{
                  color: "#7b8494",
                  fontSize: "13px",
                  margin: "5px 0 0",
                }}
              >
                {shopForm.shopType === "yes"
                  ? "Multiple Shops – enter separate shop details"
                  : "Single Shop – company details are auto-filled"}
              </p>
            </div>

            <button
              type="button"
              className="sm-secondary"
              onClick={closeShopForm}
            >
              <X size={17} />
            </button>
          </div>

          <form onSubmit={handleShopSave}>
            <div className="sm-grid">
              <FormField
                label="Company Name"
                name="companyName"
                value={shopForm.companyName}
                onChange={updateShopField}
                required
              />

              {shopForm.shopType === "no" && (
                <FormField
                  label="Owner Name"
                  name="ownerName"
                  value={shopForm.ownerName}
                  onChange={updateShopField}
                  required
                />
              )}

              <FormField
                label="Shop Name"
                name="shopName"
                value={shopForm.shopName}
                onChange={updateShopField}
                required
              />

              <FormField
                label="Shop Manager Name"
                name="managerName"
                value={shopForm.managerName}
                onChange={updateShopField}
                required
              />

              <FormField
                label="Phone Number"
                name="phone"
                value={shopForm.phone}
                onChange={updateShopField}
              />

              <FormField
                label="Email Address"
                name="email"
                type="email"
                value={shopForm.email}
                onChange={updateShopField}
              />

              <FormField
                label="GST Number"
                name="gst"
                value={shopForm.gst}
                onChange={updateShopField}
              />

              <div>
                <label style={labelStyle}>Status</label>

                <select
                  style={inputStyle}
                  value={shopForm.status}
                  onChange={(e) =>
                    updateShopField("status", e.target.value)
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <FormTextarea
                  label="Address"
                  value={shopForm.address}
                  onChange={(e) =>
                    updateShopField("address", e.target.value)
                  }
                  placeholder="Enter shop address"
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "22px",
              }}
            >
              <button
                type="button"
                className="sm-secondary"
                onClick={closeShopForm}
              >
                Cancel
              </button>

              <button type="submit" className="sm-primary">
                <CheckCircle size={17} />
                {editingShopId ? "Update Shop" : "Save Shop"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* REGISTERED SHOPS */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "15px",
        }}
      >
        <h3 style={{ margin: 0, fontSize: "17px" }}>
          Registered Shops ({shopList.length})
        </h3>

        <div
          style={{
            position: "relative",
            width: "260px",
            maxWidth: "100%",
          }}
        >
          <Search
            size={16}
            style={{
              position: "absolute",
              left: "11px",
              top: "12px",
              color: "#94a3b8",
            }}
          />

          <input
            style={{ ...inputStyle, paddingLeft: "35px" }}
            value={shopSearch}
            onChange={(e) => setShopSearch(e.target.value)}
            placeholder="Search shops..."
          />
        </div>
      </div>

      {/* SHOPS TABLE */}
      <div className="sm-table-wrap">
        <table className="sm-table">
          <thead>
            <tr>
              <th>Shop Name</th>
              <th>Company Name</th>
              <th>Manager Name</th>
              <th>Phone</th>
              <th>Shop Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredShops.map((shop, index) => (
              <tr key={shop.id || shop._id || index}>
                <td style={{ fontWeight: 600 }}>
                  {shop.shopName || shop.name}
                </td>

                <td>{shop.companyName || "-"}</td>

                <td>
                  {shop.managerName ||
                    shop.ownerName ||
                    shop.owner ||
                    "-"}
                </td>

                <td>{shop.phone || "-"}</td>

                <td>
                  {shop.shopType === "yes" || shop.multipleShops
                    ? "Multiple"
                    : "Single"}
                </td>

                <td>
                  <span
                    style={{
                      color:
                        shop.status === "Inactive"
                          ? "#dc2626"
                          : "#15803d",
                      background:
                        shop.status === "Inactive"
                          ? "#fef2f2"
                          : "#f0fdf4",
                      padding: "5px 9px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    {shop.status || "Active"}
                  </span>
                </td>

                {/* COMPACT MANAGE FEATURES BUTTON */}
                <td>
                  <button
                    type="button"
                    title="Manage Company Features"
                    className="sm-manage-btn"
                    onClick={() => handleOpenFeatures(shop)}
                  >
                    <Settings2 size={15} />
                    Manage
                  </button>
                </td>
              </tr>
            ))}

            {filteredShops.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  style={{
                    textAlign: "center",
                    padding: "35px",
                    color: "#94a3b8",
                  }}
                >
                  <Store
                    size={25}
                    style={{
                      display: "block",
                      margin: "0 auto 8px",
                    }}
                  />
                  No shops registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MANAGE FEATURES MODAL */}
      {featureCompany && (
        <div
          className="sm-feature-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setFeatureCompany(null);
            }
          }}
        >
          <div className="sm-feature-content">
            {/* MODAL HEADER */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "12px",
                marginBottom: "18px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "9px",
                    marginBottom: "7px",
                  }}
                >
                  <div
                    style={{
                      width: "38px",
                      height: "38px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#fff7ed",
                      color: "#ea7b16",
                      borderRadius: "10px",
                    }}
                  >
                    <Settings2 size={20} />
                  </div>

                  <h3 style={{ margin: 0, fontSize: "19px" }}>
                    Manage Features
                  </h3>
                </div>

                <p
                  style={{
                    margin: 0,
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  Company:{" "}
                  <strong style={{ color: "#202938" }}>
                    {companyName(featureCompany)}
                  </strong>
                </p>
              </div>

              <button
                type="button"
                className="sm-secondary"
                onClick={() => setFeatureCompany(null)}
                style={{ padding: "7px" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* ADMIN INFORMATION */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                padding: "13px",
                borderRadius: "9px",
                background: "#eff6ff",
                color: "#1d4ed8",
                marginBottom: "18px",
              }}
            >
              <ShieldCheck size={22} />

              <div>
                <strong style={{ fontSize: "13px" }}>
                  Super Admin Control
                </strong>

                <p
                  style={{
                    margin: "3px 0 0",
                    fontSize: "12px",
                  }}
                >
                  Enable or disable the features available to this company.
                </p>
              </div>
            </div>

            {/* FEATURE COUNTS */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "10px",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  padding: "13px",
                  borderRadius: "9px",
                  background: "#f0fdf4",
                  border: "1px solid #dcfce7",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    color: "#15803d",
                    fontSize: "12px",
                  }}
                >
                  Enabled Features
                </p>

                <h3
                  style={{
                    margin: "5px 0 0",
                    fontSize: "23px",
                    color: "#15803d",
                  }}
                >
                  {enabledFeatureCount}
                </h3>
              </div>

              <div
                style={{
                  padding: "13px",
                  borderRadius: "9px",
                  background: "#fff7ed",
                  border: "1px solid #fed7aa",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    color: "#c2410c",
                    fontSize: "12px",
                  }}
                >
                  Disabled Features
                </p>

                <h3
                  style={{
                    margin: "5px 0 0",
                    fontSize: "23px",
                    color: "#c2410c",
                  }}
                >
                  {FEATURE_OPTIONS.length - enabledFeatureCount}
                </h3>
              </div>
            </div>

            {/* FEATURE LIST */}
            <div>
              {FEATURE_OPTIONS.map((feature) => {
                const isEnabled = Boolean(
                  featureSettings[feature.id]
                );

                return (
                  <div
                    key={feature.id}
                    className="sm-feature-row"
                  >
                    <div>
                      <strong
                        style={{
                          display: "block",
                          fontSize: "13px",
                          color: "#202938",
                        }}
                      >
                        {feature.name}
                      </strong>

                      <span
                        style={{
                          display: "block",
                          marginTop: "4px",
                          fontSize: "12px",
                          color: "#8490a1",
                        }}
                      >
                        {feature.description}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="sm-feature-toggle"
                      onClick={() =>
                        handleFeatureToggle(feature.id)
                      }
                      style={{
                        color: isEnabled ? "#15803d" : "#64748b",
                        background: isEnabled
                          ? "#f0fdf4"
                          : "#f1f5f9",
                      }}
                    >
                      {isEnabled ? (
                        <ToggleRight size={19} />
                      ) : (
                        <ToggleLeft size={19} />
                      )}

                      {isEnabled ? "Enabled" : "Disabled"}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* MODAL ACTIONS */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "20px",
                paddingTop: "15px",
                borderTop: "1px solid #edf0f4",
              }}
            >
              <button
                type="button"
                className="sm-secondary"
                onClick={() => setFeatureCompany(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="sm-primary"
                onClick={handleSaveFeatures}
              >
                <CheckCircle size={17} />
                Confirm & Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
