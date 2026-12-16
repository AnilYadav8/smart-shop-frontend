// import {
//   Menu,
//   X,
//   Search,
//   Plus,
//   Bell,
//   ChevronDown,
//   User,
//   LogOut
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
//   lowStockProducts,
//   profileOpen,
//   setProfileOpen
// }) {
//   return (
//     <header className="sticky top-0 z-30 flex min-h-[68px] items-center justify-between gap-3 border-b bg-white px-3 sm:px-6">

//       <div className="flex flex-1 items-center gap-3">
//         <button
//           onClick={() => setSidebarOpen(value => !value)}
//           className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
//           aria-label="Toggle sidebar"
//         >
//           {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         <div className="relative hidden max-w-sm flex-1 sm:block">
          
//         </div>
//       </div>

//       <div className="flex items-center gap-2">
//         <button
//           onClick={openAddShop}
//           className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
//         >
//           <Plus size={15} /> Add New
//         </button>

//         <button
//           onClick={() => navigate("/reports")}
//           className="hidden rounded-lg bg-[#102b49] px-4 py-2.5 text-xs font-semibold text-white sm:block"
//         >
//           POS
//         </button>

//         <div className="relative">
//           <button
//             onClick={() => setNotificationOpen(value => !value)}
//             className="relative rounded-lg p-2 hover:bg-slate-100"
//           >
//             <Bell size={18} />
//             <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
//           </button>

//           {notificationOpen && (
//             <div className="absolute right-0 top-12 z-50 w-64 rounded-xl border bg-white p-4 shadow-xl">
//               <p className="text-sm font-bold">Notifications</p>

//               <p className="mt-2 text-xs text-slate-500">
//                 {lowStockProducts.length
//                   ? `${lowStockProducts.length} products have low stock.`
//                   : "You are all caught up."}
//               </p>
//             </div>
//           )}
//         </div>

//         <div className="relative">
//           <button
//             onClick={() => setProfileOpen(value => !value)}
//             className="flex items-center gap-2 rounded-lg p-1 hover:bg-slate-100"
//           >
//             <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white">
//               AU
//             </div>

//             <ChevronDown size={14} />
//           </button>

//           {profileOpen && (
//             <div className="absolute right-0 top-12 z-50 w-48 rounded-xl border bg-white p-2 shadow-xl">
//               <p className="border-b px-3 py-2 text-xs font-bold">
//                 Admin User
//               </p>

//               <button
//                 onClick={() => {
//                   setProfileOpen(false);
//                   alert("Login backend integration pending.");
//                 }}
//                 className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-slate-50"
//               >
//                 <User size={15} /> Login
//               </button>

//               <button
//                 onClick={() => {
//                   setProfileOpen(false);
//                   alert("Logout backend integration pending.");
//                 }}
//                 className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-600 hover:bg-red-50"
//               >
//                 <LogOut size={15} /> Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Navbar;




import { useMemo } from "react";

import {
  Menu,
  X,
  Search,
  Plus,
  Bell,
  ChevronDown,
  User,
  LogOut,
  Package,
  AlertTriangle
} from "lucide-react";

function Navbar({
  sidebarOpen,
  setSidebarOpen,
  globalSearch,
  setGlobalSearch,
  openAddShop,
  navigate,
  notificationOpen,
  setNotificationOpen,
  lowStockProducts = [],
  profileOpen,
  setProfileOpen
}) {

  const notifications = useMemo(() => {
    return lowStockProducts.slice(0, 5);
  }, [lowStockProducts]);

  return (
    <header className="sticky top-0 z-30 flex min-h-[72px] items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-3 shadow-sm backdrop-blur-md sm:px-6">

      {/* LEFT SECTION */}

      <div className="flex min-w-0 flex-1 items-center gap-3">

        <button
          onClick={() => setSidebarOpen(value => !value)}
          className="rounded-xl p-2 text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* GLOBAL SEARCH */}

        <div className="relative hidden max-w-md flex-1 sm:block">

          

          {globalSearch && (
            <button
              onClick={() => setGlobalSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}

        </div>

      </div>

      {/* RIGHT SECTION */}

      <div className="flex items-center gap-2">

        {/* ADD SHOP */}

        <button
          onClick={openAddShop}
          className="flex items-center gap-1.5 rounded-xl bg-orange-500 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-orange-600 hover:shadow-md sm:px-4"
        >
          <Plus size={16} />
          <span>Add New</span>
        </button>

        {/* POS */}

        <button
          onClick={() => navigate("/reports")}
          className="hidden rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-700 sm:block"
        >
          POS
        </button>

        {/* NOTIFICATIONS */}

        <div className="relative">

          <button
            onClick={() => {
              setNotificationOpen(value => !value);
              setProfileOpen(false);
            }}
            className="relative rounded-xl p-2.5 text-slate-600 transition hover:bg-orange-50 hover:text-orange-600"
            aria-label="Notifications"
          >
            <Bell size={19} />

            {lowStockProducts.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                {lowStockProducts.length > 9
                  ? "9+"
                  : lowStockProducts.length}
              </span>
            )}

          </button>

          {notificationOpen && (
            <div className="absolute right-0 top-14 z-50 w-[290px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl sm:w-80">

              <div className="flex items-center justify-between border-b p-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Notifications
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Inventory alerts
                  </p>
                </div>

                <Bell size={18} className="text-orange-500" />
              </div>

              <div className="max-h-72 overflow-y-auto p-3">

                {notifications.length > 0 ? (

                  notifications.map((product, index) => (
                    <div
                      key={product._id || product.id || index}
                      className="mb-2 flex items-start gap-3 rounded-xl bg-amber-50 p-3"
                    >
                      <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
                        <AlertTriangle size={17} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-800">
                          {product.name ||
                            product.title ||
                            "Product"}
                        </p>

                        <p className="mt-1 text-[11px] text-amber-700">
                          Low stock:{" "}
                          {product.stock ??
                            product.quantity ??
                            0}
                        </p>
                      </div>
                    </div>
                  ))

                ) : (

                  <div className="py-7 text-center">
                    <Package
                      size={28}
                      className="mx-auto text-green-500"
                    />

                    <p className="mt-2 text-sm font-semibold text-slate-700">
                      All caught up!
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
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
                className="w-full border-t p-3 text-center text-xs font-semibold text-orange-600 transition hover:bg-orange-50"
              >
                View Inventory
              </button>

            </div>
          )}

        </div>

        {/* PROFILE */}

        <div className="relative">

          <button
            onClick={() => {
              setProfileOpen(value => !value);
              setNotificationOpen(false);
            }}
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-100"
          >

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
              AU
            </div>

            <ChevronDown size={15} className="text-slate-500" />

          </button>

          {profileOpen && (

            <div className="absolute right-0 top-14 z-50 w-52 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">

              <div className="border-b px-3 py-3">
                <p className="text-sm font-bold text-slate-800">
                  Admin User
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Super Administrator
                </p>
              </div>

              <button
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/settings");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-slate-600 transition hover:bg-slate-50"
              >
                <User size={16} />
                Profile Settings
              </button>

              <button
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/login");
                  sessionStorage.removeItem("token");
          sessionStorage.removeItem("userRole");
          sessionStorage.removeItem("userName");
          sessionStorage.removeItem("userEmail");
                 // alert("Logout backend integration pending.");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-red-600 transition hover:bg-red-50"
              >
                <LogOut size={16} />
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </header>
  );
}

export default Navbar;
