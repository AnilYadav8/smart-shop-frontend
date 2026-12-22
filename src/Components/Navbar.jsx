





import { useMemo } from "react";
import { useLocation } from "react-router-dom";

import {
  Menu,
  X,
  Bell,
  ChevronDown,
  User,
  LogOut,
  Package,
  AlertTriangle,
  Plus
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
  const location = useLocation();

  // Automatic page heading according to route
  const pageHeadings = {
    "/dashboard": "Dashboard",
    "/shop-dashboard": "Admin Dashboard",
    "/companies": "Company Management",
    "/shops": "Shop Management",
    "/inventory": "Inventory",
    "/users": "User Management",
    "/subscriptions": "Subscriptions",
    "/payments": "Payment Management",
    "/features": "Feature Management",
    "/supports": "Support Management",
    "/reports": "Reports",
    "/settings": "Settings"
  };

  const currentHeading =
    pageHeadings[location.pathname] || "Dashboard";

  const notifications = useMemo(() => {
    return lowStockProducts.slice(0, 5);
  }, [lowStockProducts]);

  return (
    <header className="sticky top-0 z-30 flex min-h-[30px] items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-3 shadow-sm backdrop-blur-md sm:px-6">

      {/* LEFT SECTION */}
      <div className="flex min-w-0 flex-1 items-center gap-3">

       

        {/* Dynamic Page Heading */}
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-bold text-slate-800 sm:text-xl">
            {currentHeading}
          </h1>

          <p className="hidden text-xs text-slate-400 sm:block">
            Manage your {currentHeading.toLowerCase()}
          </p>
        </div>

      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-2">

        {/* ADD NEW */}
        <button
          type="button"
          onClick={openAddShop}
          className="flex items-center gap-1.5 rounded-xl bg-orange-500 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-orange-600 hover:shadow-md sm:px-4"
        >
          <Plus size={16} />
          <span>Add New</span>
        </button>

        {/* POS */}
        <button
          type="button"
          onClick={() => navigate("/reports")}
          className="hidden rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-700 sm:block"
        >
          POS
        </button>

        {/* NOTIFICATIONS */}
        <div className="relative">

          <button
            type="button"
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
                          {product.name || product.title || "Product"}
                        </p>

                        <p className="mt-1 text-[11px] text-amber-700">
                          Low stock:{" "}
                          {product.stock ?? product.quantity ?? 0}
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
                type="button"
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

       

      </div>
    </header>
  );
}

export default Navbar;
