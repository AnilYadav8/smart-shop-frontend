





// import { useMemo } from "react";
// import { useLocation } from "react-router-dom";

// import {
//   Menu,
//   X,
//   Bell,
//   ChevronDown,
//   User,
//   LogOut,
//   Package,
//   AlertTriangle,
//   Plus
// } from "lucide-react";

// function Navbar({
//   sidebarOpen,
//   setSidebarOpen,
//   globalSearch,
//   setGlobalSearch,
//   openAddShop,
//   navigate,
//   notificationOpen,
//   setNotificationOpen,
//   lowStockProducts = [],
//   profileOpen,
//   setProfileOpen
// }) {
//   const location = useLocation();

//   // Automatic page heading according to route
//   const pageHeadings = {
//     "/dashboard": "Dashboard",
//     "/shop-dashboard": "Admin Dashboard",
//     "/companies": "Company Management",
//     "/shops": "Shop Management",
//     "/inventory": "Inventory",
//     "/users": "User Management",
//     "/subscriptions": "Subscriptions",
//     "/payments": "Payment Management",
//     "/features": "Feature Management",
//     "/supports": "Support Management",
//     "/reports": "Reports",
//     "/settings": "Settings"
//   };

//   const currentHeading =
//     pageHeadings[location.pathname] || "Dashboard";

//   const notifications = useMemo(() => {
//     return lowStockProducts.slice(0, 5);
//   }, [lowStockProducts]);

//   return (
//     <header className="sticky top-0 z-30 flex min-h-[30px] items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-3 shadow-sm backdrop-blur-md sm:px-6">

//       {/* LEFT SECTION */}
//       <div className="flex min-w-0 flex-1 items-center gap-3">

       

//         {/* Dynamic Page Heading */}
//         <div className="min-w-0 flex-1">
//           <h1 className="truncate text-lg font-bold text-slate-800 sm:text-xl">
//             {currentHeading}
//           </h1>

//           <p className="hidden text-xs text-slate-400 sm:block">
//             Manage your {currentHeading.toLowerCase()}
//           </p>
//         </div>

//       </div>

//       {/* RIGHT SECTION */}
//       <div className="flex items-center gap-2">

//         {/* ADD NEW */}
//         <button
//           type="button"
//           onClick={openAddShop}
//           className="flex items-center gap-1.5 rounded-xl bg-orange-500 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-orange-600 hover:shadow-md sm:px-4"
//         >
//           <Plus size={16} />
//           <span>Add New</span>
//         </button>

//         {/* POS */}
//         <button
//           type="button"
//           onClick={() => navigate("/reports")}
//           className="hidden rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-700 sm:block"
//         >
//           POS
//         </button>

//         {/* NOTIFICATIONS */}
//         <div className="relative">

//           <button
//             type="button"
//             onClick={() => {
//               setNotificationOpen(value => !value);
//               setProfileOpen(false);
//             }}
//             className="relative rounded-xl p-2.5 text-slate-600 transition hover:bg-orange-50 hover:text-orange-600"
//             aria-label="Notifications"
//           >
//             <Bell size={19} />

//             {lowStockProducts.length > 0 && (
//               <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
//                 {lowStockProducts.length > 9
//                   ? "9+"
//                   : lowStockProducts.length}
//               </span>
//             )}
//           </button>

//           {notificationOpen && (
//             <div className="absolute right-0 top-14 z-50 w-[290px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl sm:w-80">

//               <div className="flex items-center justify-between border-b p-4">
//                 <div>
//                   <h3 className="text-sm font-bold text-slate-800">
//                     Notifications
//                   </h3>

//                   <p className="mt-1 text-xs text-slate-500">
//                     Inventory alerts
//                   </p>
//                 </div>

//                 <Bell size={18} className="text-orange-500" />
//               </div>

//               <div className="max-h-72 overflow-y-auto p-3">

//                 {notifications.length > 0 ? (
//                   notifications.map((product, index) => (
//                     <div
//                       key={product._id || product.id || index}
//                       className="mb-2 flex items-start gap-3 rounded-xl bg-amber-50 p-3"
//                     >
//                       <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
//                         <AlertTriangle size={17} />
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <p className="text-xs font-semibold text-slate-800">
//                           {product.name || product.title || "Product"}
//                         </p>

//                         <p className="mt-1 text-[11px] text-amber-700">
//                           Low stock:{" "}
//                           {product.stock ?? product.quantity ?? 0}
//                         </p>
//                       </div>
//                     </div>
//                   ))
//                 ) : (
//                   <div className="py-7 text-center">
//                     <Package
//                       size={28}
//                       className="mx-auto text-green-500"
//                     />

//                     <p className="mt-2 text-sm font-semibold text-slate-700">
//                       All caught up!
//                     </p>

//                     <p className="mt-1 text-xs text-slate-500">
//                       No low-stock alerts.
//                     </p>
//                   </div>
//                 )}

//               </div>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setNotificationOpen(false);
//                   navigate("/inventory");
//                 }}
//                 className="w-full border-t p-3 text-center text-xs font-semibold text-orange-600 transition hover:bg-orange-50"
//               >
//                 View Inventory
//               </button>

//             </div>
//           )}
//         </div>

       

//       </div>
//     </header>
//   );
// }

// export default Navbar;






import { useLocation } from "react-router-dom";
import {
  Menu, X, Bell, User, LogOut, Package,
  AlertTriangle, Plus, Search, Settings,
  MessageCircle, ChevronDown
} from "lucide-react";

function Navbar({
  sidebarOpen, setSidebarOpen,
  globalSearch, setGlobalSearch,
  openAddShop, navigate,
  notificationOpen, setNotificationOpen,
  lowStockProducts = [],
  profileOpen, setProfileOpen
}) {
  const location = useLocation();

  // Page headings
  const headings = {
    "/dashboard": "Dashboard",
    "/shop-dashboard": "Admin Dashboard",
    "/companies": "Company Management",
    "/shops": "Shop Management",
    "/inventory": "Inventory",
    "/users": "User Management",
    "/categories": "Category",
    "/subscriptions": "Subscriptions",
    "/payments": "Payment Management",
    "/product-management": "Product Management",
    "/features": "Feature Management",
    "/supports": "Support Management",
    "/reports": "Reports",
    "/settings": "Settings"
  };

  const heading = headings[location.pathname] || "Dashboard";

  const role =
    sessionStorage.getItem("userRole") ||
    localStorage.getItem("userRole") ||
    "superadmin";

  const isSuperAdmin = ["superadmin", "super_admin"].includes(
    role.toLowerCase()
  );

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("userRole");

    sessionStorage.clear();

    setProfileOpen(false);
    setNotificationOpen(false);
    navigate("/login");
  };

  return (
  <header className="sticky top-0 z-40 w-full shrink-0 border-b border-slate-200 bg-white shadow-sm">

      {/* Main Navbar */}
<div className="flex h-[70px] items-center justify-between gap-3 border-b border-slate-200 px-3 sm:px-5">
        {/* Left Section */}
        <div className="flex min-w-0 items-center gap-3">
          {/* <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-orange-50"
          >
            {sidebarOpen ? <X size={21} /> : <Menu size={21} />}
          </button> */}

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-slate-800 sm:text-xl">
              {heading}
            </h1>
            <p className="hidden text-xs text-slate-400 sm:block">
              Welcome to SmartShop dashboard.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">

          {/* Search */}
          <div className="hidden items-center gap-2 rounded-xl border bg-slate-50 px-3 py-2 md:flex">
            <Search size={17} className="text-slate-400" />
            <input
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search Dashboard..."
              className="w-36 bg-transparent text-xs outline-none lg:w-48"
            />
          </div>

          {/* Add New */}
          <button
            onClick={openAddShop}
            className="flex items-center gap-1 rounded-xl bg-orange-500 px-3 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Add New</span>
          </button>

          {/* POS */}
          <button
            onClick={() => navigate("/reports")}
            className="hidden rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-700 lg:block"
          >
            POS
          </button>

          {/* Messages */}
          {/* <button
            onClick={() => navigate("/supports")}
            className="hidden rounded-xl p-2.5 text-slate-500 hover:bg-orange-50 sm:block"
            title="Messages"
          >
            <MessageCircle size={19} />
          </button> */}

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setNotificationOpen(!notificationOpen);
                setProfileOpen(false);
              }}
              className="relative rounded-xl p-2.5 text-slate-500 hover:bg-orange-50"
            >
              <Bell size={20} />

              {lowStockProducts.length > 0 && (
                <span className="absolute right-1 top-1 rounded-full bg-red-500 px-1 text-[9px] text-white">
                  {lowStockProducts.length > 9
                    ? "9+"
                    : lowStockProducts.length}
                </span>
              )}
            </button>

            {notificationOpen && (
              <div className="absolute right-0 top-12 z-50 w-[290px] overflow-hidden rounded-xl border bg-white shadow-xl sm:w-80">

                <div className="flex items-center justify-between border-b p-4">
                  <div>
                    <h3 className="text-sm font-bold">Notifications</h3>
                    <p className="text-xs text-slate-400">
                      Inventory alerts
                    </p>
                  </div>
                  <button onClick={() => setNotificationOpen(false)}>
                    <X size={18} />
                  </button>
                </div>

                <div className="max-h-72 overflow-y-auto p-3">
                  {lowStockProducts.length > 0 ? (
                    lowStockProducts.slice(0, 5).map((product, index) => (
                      <div
                        key={product._id || product.id || index}
                        className="mb-2 flex items-center gap-3 rounded-lg bg-amber-50 p-3"
                      >
                        <AlertTriangle size={19} className="text-amber-600" />
                        <div>
                          <p className="text-xs font-semibold">
                            {product.name || product.title || "Product"}
                          </p>
                          <p className="text-xs text-amber-700">
                            Low stock: {product.stock ?? product.quantity ?? 0}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-6 text-center">
                      <Package className="mx-auto text-green-500" size={28} />
                      <p className="mt-2 text-sm font-semibold">
                        All caught up!
                      </p>
                      <p className="text-xs text-slate-400">
                        No low-stock alerts.
                      </p>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {
                    setNotificationOpen(false);
                    navigate("/inventory");
                  }}
                  className="w-full border-t p-3 text-xs font-semibold text-orange-600 hover:bg-orange-50"
                >
                  View Inventory →
                </button>
              </div>
            )}
          </div>

         
        

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotificationOpen(false);
              }}
              className="flex items-center gap-1 rounded-xl p-1.5 hover:bg-slate-50"
            >
              <div className="rounded-xl bg-orange-100 p-2 text-orange-600">
                <User size={19} />
              </div>
              <ChevronDown size={15} className="hidden sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-12 z-50 w-56 rounded-xl border bg-white p-3 shadow-xl">

                <div className="mb-2 border-b pb-3">
                  <p className="text-sm font-bold">
                    {isSuperAdmin ? "Super Admin" : "Admin User"}
                  </p>
                  <p className="text-xs text-slate-400">
                    {isSuperAdmin ? "Super Administrator" : "Shop Administrator"}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/settings");
                  }}
                  className="flex w-full items-center gap-2 rounded-lg p-2 text-xs hover:bg-orange-50"
                >
                  <Settings size={16} />
                  Account Settings
                </button>

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg p-2 text-xs text-red-600 hover:bg-red-50"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Search */}
      <div className="border-t px-3 py-2 md:hidden">
        <div className="flex items-center gap-2 rounded-lg border bg-slate-50 px-3 py-2">
          <Search size={16} className="text-slate-400" />
          <input
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search Dashboard..."
            className="w-full bg-transparent text-xs outline-none"
          />
        </div>
      </div>

    </header>
  );
}

export default Navbar;
