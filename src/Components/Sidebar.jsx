










// import { useState } from "react";

// import {
//   Store,
//   Users,
//   Tags,
//   CreditCard,
//   Settings,
//   Package,
//   PackageSearch,
//   BarChart3,
//   X,
//   ChevronRight,
//   ChevronLeft,
//   Building2,
//   LayoutDashboard,
//   LogOut
// } from "lucide-react";

// // ================= SUPER ADMIN MENU =================
// const superAdminMenuItems = [
//   { name: "Company Management", icon: Building2, group: "Main" },
//   // { name: "Shop Management", icon: Store, group: "Main" },
//   // { name: "Inventory", icon: Package, group: "Management" },
//   { name: "User Management", icon: Users, group: "Management" },
//   { name: "Category", icon: Tags, group: "Management" },
//   { name: "Subscriptions", icon: CreditCard, group: "Management" },
//   { name: "Payment Management", icon: CreditCard, group: "Management" },
//  { name: "Product Management", icon: PackageSearch, group: "Management" },
//   {name: "Feature Management", icon: Package,group: "Management"},
  
//   { name: "Support Management", icon: Users, group: "Management" },
//   { name: "Reports", icon: BarChart3, group: "Management" },
//   { name: "Admin Dashboard", icon: LayoutDashboard, group: "Main" },
//   { name: "Settings", icon: Settings, group: "Other" }
// ];

// // ================= ADMIN USER MENU =================
// const adminUserMenuItems = [
//   // { name: "Admin Dashboard", icon: LayoutDashboard, group: "Main" },
//   { name: "Inventory", icon: Package, group: "Management" },
//   { name: "Reports", icon: BarChart3, group: "Management" },
//   // { name: "Settings", icon: Settings, group: "Other" }
// ];

// // ================= MENU ROUTES =================
// export const menuRoutes = {
//   Dashboard: "/dashboard",
//   "Company Management": "/companies",
//   // "Shop Management": "/shops",
//   Inventory: "/inventory",
//   "User Management": "/users",
//   "Category": "/categories",
//   Subscriptions: "/subscriptions",
//   "Payment Management": "/payments",
//   "Product Management": "/product-management",
//   "Feature Management": "/features",
//   "Support Management": "/supports",
//   Reports: "/reports",
//   "Admin Dashboard": "/shop-dashboard",
//   Settings: "/settings"
// };

// // ================= SIDEBAR =================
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

//   // Get login role
//   const storedRole =
//     sessionStorage.getItem("userRole") ||
//     localStorage.getItem("userRole") ||
//     "SUPER_ADMIN";

//   const normalizedRole = storedRole.toLowerCase();

//   const isSuperAdmin =
//     normalizedRole === "super_admin" ||
//     normalizedRole === "superadmin";

//   // Separate menus according to role
//   const menuItems = isSuperAdmin
//     ? superAdminMenuItems
//     : adminUserMenuItems;

//   const collapsed =
//     typeof isCollapsed === "boolean"
//       ? isCollapsed
//       : internalCollapsed;

//   const toggleCollapsed = () => {
//     if (typeof setIsCollapsed === "function") {
//       setIsCollapsed(v => !v);
//     } else {
//       setInternalCollapsed(v => !v);
//     }
//   };

//   const groups = ["Main", "Management", "Other"];

//   // Menu navigation
//   const handleNavigate = menuName => {
//     const route = menuRoutes[menuName] || "/dashboard";

//     navigate(route);
//     setAdminMenuOpen(false);

//     if (window.innerWidth < 768) {
//       setSidebarOpen(false);
//     }
//   };

//   // Logout
//   const handleLogout = () => {
//     setAdminMenuOpen(false);

//     sessionStorage.removeItem("token");
//     sessionStorage.removeItem("userRole");
//     sessionStorage.removeItem("userName");
//     sessionStorage.removeItem("userEmail");

//     localStorage.removeItem("token");
//     localStorage.removeItem("adminToken");
//     localStorage.removeItem("userRole");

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
//         } ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         {/* Logo Section */}
//         <div className="relative flex h-[68px] items-center justify-between border-b px-4">
//           <button
//             type="button"
//             onClick={() => {
//   navigate(
//     isSuperAdmin ? "/dashboard" : "/shop-dashboard"
//   );
// }}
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
//                 {isSuperAdmin ? "Super Admin" : "Admin User"}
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
//           {groups.map(group => {
//             const groupItems = menuItems.filter(
//               item => item.group === group
//             );

//             if (groupItems.length === 0) return null;

//             return (
//               <div key={group} className="mb-6">
//                 <p
//                   className={`mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 ${
//                     collapsed ? "md:hidden" : ""
//                   }`}
//                 >
//                   {group}
//                 </p>

//                 {groupItems.map(item => {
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
//                         <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-3.5 hidden -translate-y-1/2 whitespace-nowrap rounded-lg border border-orange-500/30 bg-[#102b49] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-all group-hover:opacity-100 md:block">
//                           {item.name}
//                         </span>
//                       )}
//                     </button>
//                   );
//                 })}
//               </div>
//             );
//           })}
//         </nav>

//         {/* Admin User Section */}
//         <div className="border-t p-3">
//           <div className="relative">
//             <button
//               type="button"
//               onClick={() => setAdminMenuOpen(prev => !prev)}
//               className={`group flex w-full cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-2.5 text-left transition hover:bg-orange-50 ${
//                 collapsed ? "md:justify-center" : ""
//               }`}
//             >
//               <div className="shrink-0 rounded-full bg-orange-100 p-2 text-xs font-bold text-orange-700">
//                 {isSuperAdmin ? "SA" : "AU"}
//               </div>

//               <div className={`flex-1 ${collapsed ? "md:hidden" : ""}`}>
//                 <p className="text-xs font-bold text-slate-800">
//                   {isSuperAdmin ? "Super Admin" : "Admin User"}
//                 </p>

//                 <p className="text-[11px] text-slate-500">
//                   {isSuperAdmin
//                     ? "Super Administrator"
//                     : "Shop Administrator"}
//                 </p>
//               </div>

//               <span className={collapsed ? "md:hidden" : ""}>
//                 {adminMenuOpen ? (
//                   <ChevronLeft size={17} />
//                 ) : (
//                   <ChevronRight size={17} />
//                 )}
//               </span>
//             </button>

//             {/* Logout Popup */}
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
  Users, Tags, CreditCard, Settings, Package,
  PackageSearch, BarChart3, X, ChevronRight,
  ChevronLeft, Building2, LayoutDashboard, LogOut
} from "lucide-react";

// Super Admin Menu
const superAdminMenu = [
  { name: "Company Management", icon: Building2, group: "Main" },
  { name: "User Management", icon: Users, group: "Management" },

  { name: "Subscriptions", icon: CreditCard, group: "Management" },
  { name: "Payment Management", icon: CreditCard, group: "Management" },
 
  { name: "Feature Management", icon: Package, group: "Management" },
  { name: "Support Management", icon: Users, group: "Management" },
  { name: "Reports", icon: BarChart3, group: "Management" },
 
  { name: "Settings", icon: Settings, group: "Other" }
];

// Admin User Menu
const adminMenu = [
   { name: "Admin Dashboard", icon: LayoutDashboard, group: "Main" },
    { name: "Product Management", icon: PackageSearch, group: "Management" },
      { name: "Category", icon: Tags, group: "Management" },
  { name: "Inventory", icon: Package, group: "Management" },
  { name: "Reports", icon: BarChart3, group: "Management" }
];

// Menu Routes
export const menuRoutes = {
  "Company Management": "/companies",
  "User Management": "/users",
  "Category": "/categories",
  "Subscriptions": "/subscriptions",
  "Payment Management": "/payments",
  "Product Management": "/product-management",
  "Feature Management": "/features",
  "Support Management": "/supports",
  "Admin Dashboard": "/shop-dashboard",
  "Inventory": "/inventory",
  "Reports": "/reports",
  "Settings": "/settings"
};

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

  // User Role
  const role =
    sessionStorage.getItem("userRole") ||
    localStorage.getItem("userRole") ||
    "superadmin";

  const isSuperAdmin = ["superadmin", "super_admin"].includes(
    role.toLowerCase()
  );

  const menuItems = isSuperAdmin ? superAdminMenu : adminMenu;

  // Sidebar Collapse
  const collapsed = typeof isCollapsed === "boolean"
    ? isCollapsed
    : internalCollapsed;

  const toggleSidebar = () => {
    if (setIsCollapsed) {
      setIsCollapsed(!collapsed);
    } else {
      setInternalCollapsed(!collapsed);
    }
  };

  // Navigate Menu
  const handleNavigate = (name) => {
    navigate(menuRoutes[name] || "/dashboard");
    setAdminMenuOpen(false);

    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  // Logo Click
  const handleLogoClick = () => {
    navigate(isSuperAdmin ? "/dashboard" : "/shop-dashboard");

    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("userRole");

    sessionStorage.clear();

    navigate("/login");
  };

  const groups = ["Main", "Management", "Other"];

  return (
    <>
      {/* Mobile Background */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-[100dvh] flex-col border-r bg-white transition-all duration-300 ${
          collapsed ? "w-[250px] md:w-[76px]" : "w-[250px]"
        } ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* Logo */}
        <div className="relative flex h-[76px] shrink-0 items-center justify-between border-b px-4">

          <button
            onClick={handleLogoClick}
            className="flex items-center gap-3"
          >
            <div className="rounded-xl bg-orange-500 px-3 py-2 text-xl font-bold text-white">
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

          {/* Collapse Button */}
          <button
            onClick={toggleSidebar}
            className="absolute -right-3.5 top-1/2 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border bg-white text-slate-600 shadow-sm hover:bg-orange-500 hover:text-white md:flex"
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>

          {/* Mobile Close */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu - Only this area scrolls */}
        <nav className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-3 py-5">

          {groups.map((group) => {
            const items = menuItems.filter(item => item.group === group);

            if (!items.length) return null;

            return (
              <div key={group} className="mb-5">

                <p className={`mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 ${
                  collapsed ? "md:hidden" : ""
                }`}>
                  {group}
                </p>

                {items.map((item) => {
                  const Icon = item.icon;
                  const selected = activeMenu === item.name;

                  return (
                    <button
                      key={item.name}
                      onClick={() => handleNavigate(item.name)}
                      title={collapsed ? item.name : ""}
                      className={`group relative mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                        collapsed ? "md:justify-center md:px-0" : ""
                      } ${
                        selected
                          ? "bg-orange-50 font-semibold text-orange-600"
                          : "text-slate-600 hover:bg-slate-50 hover:text-orange-600"
                      }`}
                    >
                      <Icon size={19} className="shrink-0" />

                      <span className={`flex-1 text-left ${
                        collapsed ? "md:hidden" : ""
                      }`}>
                        {item.name}
                      </span>

                      {selected && !collapsed && (
                        <ChevronRight size={15} />
                      )}

                      {collapsed && (
                        <span className="absolute left-full top-1/2 z-[100] ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs text-white opacity-0 shadow-lg group-hover:opacity-100 md:block">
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

        {/* Bottom User Section - Always Visible */}
        <div className="relative shrink-0 border-t bg-white p-3">

          <button
            onClick={() => setAdminMenuOpen(!adminMenuOpen)}
            className={`flex w-full items-center gap-3 rounded-xl bg-slate-50 p-2.5 hover:bg-orange-50 ${
              collapsed ? "md:justify-center" : ""
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-700">
              {isSuperAdmin ? "SA" : "AU"}
            </div>

            <div className={`flex-1 text-left ${collapsed ? "md:hidden" : ""}`}>
              <p className="text-xs font-bold text-slate-800">
                {isSuperAdmin ? "Super Admin" : "Admin User"}
              </p>
              <p className="text-[11px] text-slate-500">
                {isSuperAdmin ? "Super Administrator" : "Shop Administrator"}
              </p>
            </div>

            {!collapsed && (
              <ChevronRight size={17} />
            )}
          </button>

          {/* Logout Popup */}
          {adminMenuOpen && (
            <div className={`absolute bottom-full z-[100] mb-2 w-48 rounded-xl border bg-white p-2 shadow-xl ${
              collapsed ? "left-0 md:left-full md:ml-3" : "left-3"
            }`}>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>

      </aside>
    </>
  );
}

export default Sidebar;
