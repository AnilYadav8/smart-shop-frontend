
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
            

            {profileOpen && (
              <div className="absolute right-0 top-12 z-50 w-56 rounded-xl border bg-white p-3 shadow-xl">

              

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
                 className="flex w-full items-center gap-2 rounded-lg p-3 text-sm text-red-600 hover:bg-red-50"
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
