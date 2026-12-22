




// import { useState } from "react";

// import {
//   Store,
//   Users,
//   CreditCard,
//   Settings,
//   Package,
//   BarChart3,
//   X,
//   ChevronRight,
//   ChevronLeft,
//   Building2,
//   LayoutDashboard,
//   LogOut
// } from "lucide-react";

// //Super Admin Menu
// const superAdminMenuItem = [
//   { name: "Company Management", icon: Building2, group: "Main" },
//   { name: "Shop Management", icon: Store, group: "Main" },
//   { name: "Inventory", icon: Package, group: "Management" },
//   { name: "User Management", icon: Users, group: "Management" },
//   { name: "Subscriptions", icon: CreditCard, group: "Management" },
//   { name: "Payment Management", icon: CreditCard, group: "Management" },
//   { name: "Feature Management", icon: Package, group: "Management" },
//   {nmae:"Support MAnagement" , icon: Package , group: "Management"},
//   { name: "Reports", icon: BarChart3, group: "Management" },
//   { name: "Admin Dashboard", icon: LayoutDashboard, group: "Main" },
//   { name: "Settings", icon: Settings, group: "Other" }
// ];

// // Admin User Menu
// const adminUserMenuItems = [
//   { name: "Admin Dashboard", icon: LayoutDashboard, group: "Main" },
//   { name: "Inventory", icon: Package, group: "Management" },
//   { name: "Reports", icon: BarChart3, group: "Management" },
//   { name: "Settings", icon: Settings, group: "Other" }
// ];

// export const menuRoutes = {
//   Dashboard: "/dashboard",
//   "Company Management": "/companies",
//   "Shop Management": "/shops",
//   Inventory: "/inventory",
//   "User Management": "/users",
//   Subscriptions: "/subscriptions",
//   "Payment Management": "/payments",
//   "Feature Management": "/features",
//   "Support MAnagement" : "/supports",
//   Reports: "/reports",
//   "Admin Dashboard": "/shop-dashboard",
//   Settings: "/settings"
// };

// function Sidebar({
//   sidebarOpen,
//   setSidebarOpen,
//   activeMenu,
//   navigate,
//   isCollapsed,
//   setIsCollapsed
// }) {
//   const [internalCollapsed, setInternalCollapsed] = useState(false);
//   const [adminMenuOpen, setAdminMenuOpen] = useState(false);

//   const collapsed =
//     typeof isCollapsed === "boolean" ? isCollapsed : internalCollapsed;

//   const toggleCollapsed = () => {
//     if (typeof setIsCollapsed === "function") {
//       setIsCollapsed(v => !v);
//     } else {
//       setInternalCollapsed(v => !v);
//     }
//   };

//   const groups = ["Main", "Management", "Other"];

//   const handleNavigate = menuName => {
//     const route = menuRoutes[menuName] || "/dashboard";
//     navigate(route);

//     setAdminMenuOpen(false);

//     if (window.innerWidth < 768) {
//       setSidebarOpen(false);
//     }
//   };

//   const handleLogout = () => {
//     setAdminMenuOpen(false);

//     // Clear authentication data
//     localStorage.removeItem("token");
//     localStorage.removeItem("adminToken");

//     // Navigate to login
//     navigate("/login");
//   };

//   return (
//     <>
//       {/* Mobile Sidebar Overlay */}
//       {sidebarOpen && (
//         <button
//           type="button"
//           aria-label="Close sidebar overlay"
//           className="fixed inset-0 z-40 bg-black/40 md:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r bg-white transition-all duration-300 ${
//           collapsed ? "md:w-[76px]" : "w-[250px]"
//         } ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         {/* Logo Section */}
//         <div className="relative flex h-[68px] items-center justify-between border-b px-4">
//           <button
//             type="button"
//             onClick={() => handleNavigate("Dashboard")}
//             className={`flex items-center gap-2 text-left transition hover:opacity-90 ${
//               collapsed ? "md:mx-auto" : ""
//             }`}
//           >
//             <div className="shrink-0 rounded-lg bg-orange-500 px-3 py-2 font-bold text-white">
//               S
//             </div>

//             <div className={collapsed ? "md:hidden" : ""}>
//               <h1 className="text-lg font-extrabold text-slate-900">
//                 SmartShop
//               </h1>
//               <p className="text-[10px] uppercase tracking-widest text-slate-400">
//                 Super Admin
//               </p>
//             </div>
//           </button>

//           {/* Collapse / Expand */}
//           <button
//             type="button"
//             onClick={toggleCollapsed}
//             aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
//             className="absolute -right-3.5 top-1/2 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-orange-500 hover:text-white md:flex"
//           >
//             {collapsed ? (
//               <ChevronRight size={15} />
//             ) : (
//               <ChevronLeft size={15} />
//             )}
//           </button>

//           {/* Mobile Close */}
//           <button
//             type="button"
//             onClick={() => setSidebarOpen(false)}
//             className="md:hidden"
//             aria-label="Close sidebar"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Navigation Menu */}
//         <nav className="flex-1 overflow-y-auto px-3 py-5 md:overflow-visible">
//           {groups.map(group => (
//             <div key={group} className="mb-6">
//               <p
//                 className={`mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 ${
//                   collapsed ? "md:hidden" : ""
//                 }`}
//               >
//                 {group}
//               </p>

//               {superAdminMenuItem
//                 .filter(item => item.group === group)
//                 .map(item => {
//                   const Icon = item.icon;
//                   const selected = activeMenu === item.name;

//                   return (
//                     <button
//                       type="button"
//                       key={item.name}
//                       onClick={() => handleNavigate(item.name)}
//                       className={`group relative mb-1 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
//                         collapsed ? "md:justify-center md:px-0" : ""
//                       } ${
//                         selected
//                           ? "bg-orange-50 font-semibold text-orange-600"
//                           : "text-slate-600 hover:bg-slate-50"
//                       }`}
//                     >
//                       <Icon size={18} className="shrink-0" />

//                       <span
//                         className={`flex-1 text-left ${
//                           collapsed ? "md:hidden" : ""
//                         }`}
//                       >
//                         {item.name}
//                       </span>

//                       {selected && !collapsed && (
//                         <ChevronRight size={15} />
//                       )}

//                       {collapsed && (
//                         <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-3.5 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-lg border border-orange-500/30 bg-[#102b49] px-3 py-1.5 text-xs font-medium tracking-wide opacity-0 shadow-lg shadow-[#102b49]/20 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block">
//                           <span className="absolute -left-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b border-l border-orange-500/30 bg-[#102b49]" />

//                           <span
//                             className={`flex items-center gap-1.5 ${
//                               selected ? "text-orange-400" : "text-white"
//                             }`}
//                           >
//                             <span
//                               className={`h-1.5 w-1.5 rounded-full ${
//                                 selected ? "bg-orange-400" : "bg-slate-400"
//                               }`}
//                             />
//                             {item.name}
//                           </span>
//                         </span>
//                       )}
//                     </button>
//                   );
//                 })}
//             </div>
//           ))}
//         </nav>

//         {/* Admin User Section */}
//         <div className="border-t p-3">
//           <div className="relative">

//             {/* Admin User Button */}
//             <button
//               type="button"
//               onClick={() => setAdminMenuOpen(prev => !prev)}
//               className={`group flex w-full cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-2.5 text-left transition hover:bg-orange-50 ${
//                 collapsed ? "md:justify-center" : ""
//               }`}
//             >
//               <div className="shrink-0 rounded-full bg-orange-100 p-2 text-xs font-bold text-orange-700">
//                 AU
//               </div>

//               <div className={`flex-1 ${collapsed ? "md:hidden" : ""}`}>
//                 <p className="text-xs font-bold text-slate-800">
//                   Admin User
//                 </p>
//                 <p className="text-[11px] text-slate-500">
//                   Super Administrator
//                 </p>
//               </div>

            

//               {/* Admin User Arrow */}
// <span className={collapsed ? "md:hidden" : ""}>
//   {adminMenuOpen ? (
//     <ChevronLeft size={17} />
//   ) : (
//     <ChevronRight size={17} />
//   )}
// </span>
//             </button>

//             {/* Right Side Logout Popup */}
//             {adminMenuOpen && (
//               <div className="absolute bottom-0 left-full z-[100] ml-3 w-40 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
//                 <button
//                   type="button"
//                   onClick={handleLogout}
//                   className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
//                 >
//                   <LogOut size={17} />
//                   Logout
//                 </button>
//               </div>
//             )}

//           </div>
//         </div>
//       </aside>
//     </>
//   );
// }

// export default Sidebar;










import { useState } from "react";

import {
  Store,
  Users,
  Tags,
  CreditCard,
  Settings,
  Package,
  PackageSearch,
  BarChart3,
  X,
  ChevronRight,
  ChevronLeft,
  Building2,
  LayoutDashboard,
  LogOut
} from "lucide-react";

// ================= SUPER ADMIN MENU =================
const superAdminMenuItems = [
  { name: "Company Management", icon: Building2, group: "Main" },
  // { name: "Shop Management", icon: Store, group: "Main" },
  { name: "Inventory", icon: Package, group: "Management" },
  { name: "User Management", icon: Users, group: "Management" },
  { name: "Category", icon: Tags, group: "Management" },
  { name: "Subscriptions", icon: CreditCard, group: "Management" },
  { name: "Payment Management", icon: CreditCard, group: "Management" },
 { name: "Product Management", icon: PackageSearch, group: "Management" },
  {name: "Feature Management", icon: Package,group: "Management"},
  { name: "Feature Management", icon: Package, group: "Management" },
  { name: "Support Management", icon: Users, group: "Management" },
  { name: "Reports", icon: BarChart3, group: "Management" },
  { name: "Admin Dashboard", icon: LayoutDashboard, group: "Main" },
  { name: "Settings", icon: Settings, group: "Other" }
];

// ================= ADMIN USER MENU =================
const adminUserMenuItems = [
  // { name: "Admin Dashboard", icon: LayoutDashboard, group: "Main" },
  { name: "Inventory", icon: Package, group: "Management" },
  { name: "Reports", icon: BarChart3, group: "Management" },
  // { name: "Settings", icon: Settings, group: "Other" }
];

// ================= MENU ROUTES =================
export const menuRoutes = {
  Dashboard: "/dashboard",
  "Company Management": "/companies",
  // "Shop Management": "/shops",
  Inventory: "/inventory",
  "User Management": "/users",
  "Category": "/categories",
  Subscriptions: "/subscriptions",
  "Payment Management": "/payments",
  "Product Management": "/product-management",
  "Feature Management": "/features",
  "Support Management": "/supports",
  Reports: "/reports",
  "Admin Dashboard": "/shop-dashboard",
  Settings: "/settings"
};

// ================= SIDEBAR =================
function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  activeMenu,
  navigate,
  isCollapsed,
  setIsCollapsed
}) {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);

  // Get login role
  const storedRole =
    sessionStorage.getItem("userRole") ||
    localStorage.getItem("userRole") ||
    "SUPER_ADMIN";

  const normalizedRole = storedRole.toLowerCase();

  const isSuperAdmin =
    normalizedRole === "super_admin" ||
    normalizedRole === "superadmin";

  // Separate menus according to role
  const menuItems = isSuperAdmin
    ? superAdminMenuItems
    : adminUserMenuItems;

  const collapsed =
    typeof isCollapsed === "boolean"
      ? isCollapsed
      : internalCollapsed;

  const toggleCollapsed = () => {
    if (typeof setIsCollapsed === "function") {
      setIsCollapsed(v => !v);
    } else {
      setInternalCollapsed(v => !v);
    }
  };

  const groups = ["Main", "Management", "Other"];

  // Menu navigation
  const handleNavigate = menuName => {
    const route = menuRoutes[menuName] || "/dashboard";

    navigate(route);
    setAdminMenuOpen(false);

    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  // Logout
  const handleLogout = () => {
    setAdminMenuOpen(false);

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("userRole");
    sessionStorage.removeItem("userName");
    sessionStorage.removeItem("userEmail");

    localStorage.removeItem("token");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("userRole");

    navigate("/login");
  };

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r bg-white transition-all duration-300 ${
          collapsed ? "md:w-[76px]" : "w-[250px]"
        } ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo Section */}
        <div className="relative flex h-[68px] items-center justify-between border-b px-4">
          <button
            type="button"
            onClick={() => {
  navigate(
    isSuperAdmin ? "/dashboard" : "/shop-dashboard"
  );
}}
            className={`flex items-center gap-2 text-left transition hover:opacity-90 ${
              collapsed ? "md:mx-auto" : ""
            }`}
          >
            <div className="shrink-0 rounded-lg bg-orange-500 px-3 py-2 font-bold text-white">
              S
            </div>

            <div className={collapsed ? "md:hidden" : ""}>
              <h1 className="text-lg font-extrabold text-slate-900">
                SmartShop
              </h1>

              <p className="text-[10px] uppercase tracking-widest text-slate-400">
                {isSuperAdmin ? "Super Admin" : "Admin User"}
              </p>
            </div>
          </button>

          {/* Collapse / Expand */}
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="absolute -right-3.5 top-1/2 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-orange-500 hover:text-white md:flex"
          >
            {collapsed ? (
              <ChevronRight size={15} />
            ) : (
              <ChevronLeft size={15} />
            )}
          </button>

          {/* Mobile Close */}
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 md:overflow-visible">
          {groups.map(group => {
            const groupItems = menuItems.filter(
              item => item.group === group
            );

            if (groupItems.length === 0) return null;

            return (
              <div key={group} className="mb-6">
                <p
                  className={`mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 ${
                    collapsed ? "md:hidden" : ""
                  }`}
                >
                  {group}
                </p>

                {groupItems.map(item => {
                  const Icon = item.icon;
                  const selected = activeMenu === item.name;

                  return (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => handleNavigate(item.name)}
                      className={`group relative mb-1 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                        collapsed ? "md:justify-center md:px-0" : ""
                      } ${
                        selected
                          ? "bg-orange-50 font-semibold text-orange-600"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon size={18} className="shrink-0" />

                      <span
                        className={`flex-1 text-left ${
                          collapsed ? "md:hidden" : ""
                        }`}
                      >
                        {item.name}
                      </span>

                      {selected && !collapsed && (
                        <ChevronRight size={15} />
                      )}

                      {collapsed && (
                        <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-3.5 hidden -translate-y-1/2 whitespace-nowrap rounded-lg border border-orange-500/30 bg-[#102b49] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-all group-hover:opacity-100 md:block">
                          {item.name}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Admin User Section */}
        <div className="border-t p-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setAdminMenuOpen(prev => !prev)}
              className={`group flex w-full cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-2.5 text-left transition hover:bg-orange-50 ${
                collapsed ? "md:justify-center" : ""
              }`}
            >
              <div className="shrink-0 rounded-full bg-orange-100 p-2 text-xs font-bold text-orange-700">
                {isSuperAdmin ? "SA" : "AU"}
              </div>

              <div className={`flex-1 ${collapsed ? "md:hidden" : ""}`}>
                <p className="text-xs font-bold text-slate-800">
                  {isSuperAdmin ? "Super Admin" : "Admin User"}
                </p>

                <p className="text-[11px] text-slate-500">
                  {isSuperAdmin
                    ? "Super Administrator"
                    : "Shop Administrator"}
                </p>
              </div>

              <span className={collapsed ? "md:hidden" : ""}>
                {adminMenuOpen ? (
                  <ChevronLeft size={17} />
                ) : (
                  <ChevronRight size={17} />
                )}
              </span>
            </button>

            {/* Logout Popup */}
            {adminMenuOpen && (
              <div className="absolute bottom-0 left-full z-[100] ml-3 w-40 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
