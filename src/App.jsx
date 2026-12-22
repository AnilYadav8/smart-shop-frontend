
// import { useState } from "react";
// import {
//   Routes,
//   Route,
//   Navigate,
//   Outlet,
//   useOutletContext,
//   useLocation,
//   useNavigate
// } from "react-router-dom";

// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

// import SuperAdminDashboard from "./Components/SuperAdminDashboard";
// import CompanyManagement from "./Components/CompanyManagement";
// import ShopManagement from "./Components/ShopManagement";
// import Inventory from "./Inventory";
// import PaymentManagement from "./Components/PaymentManagement";
// import FeatureManagement from "./Components/FeatureManagement";
// import SupportManagement from "./Components/SupportManagement";
// import Subscriptions from "./Components/Subscriptions";
// // import Navbar from "./Components/Navbar";
// import Sidebar, { menuRoutes } from "./Components/Sidebar";
// import Admindashboard from "./Components/Admindashboard";


// import {
//   DashboardProvider,
//   useDashboardContext
// } from "./Components/DashboardContext";

// function DashboardLayout() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const {
//     openAddShop,
//     globalSearch,
//     setGlobalSearch,
//     lowStockProducts
//   } = useDashboardContext();

//   const [sidebarOpen, setSidebarOpen] = useState(
//     () => window.innerWidth >= 768
//   );
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [notificationOpen, setNotificationOpen] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);

//   const activeMenu =
//     Object.keys(menuRoutes).find(
//       menu => menuRoutes[menu] === location.pathname
//     ) || "Dashboard";

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Sidebar
//         sidebarOpen={sidebarOpen}
//         setSidebarOpen={setSidebarOpen}
//         activeMenu={activeMenu}
//         navigate={navigate}
//         isCollapsed={isCollapsed}
//         setIsCollapsed={setIsCollapsed}
//       />

//       <div
//         className={`min-h-screen transition-all duration-300 ${
//           sidebarOpen ? (isCollapsed ? "md:ml-[76px]" : "md:ml-[250px]") : ""
//         }`}
//       >
       

//         <main className="p-3 sm:p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }

// function DashboardHomeRoute() {
//   const { renderDashboardHome } = useOutletContext();
//   return renderDashboardHome();
// }

// function CompanyRoute() {
//   const {
//     companies,
//     handleCompanySave,
//     handleUseCompany
//   } = useOutletContext();

//   return (
//     <CompanyManagement
//       companies={companies}
//       onSaveCompany={handleCompanySave}
//       onUseCompany={handleUseCompany}
//     />
//   );
// }

// function ShopRoute() {
//   const {
//     shops,
//     openAddShop,
//     openEditShop,
//     deleteShop
//   } = useOutletContext();

//   return (
//     <ShopManagement
//       shops={shops}
//       onAdd={openAddShop}
//       onEdit={openEditShop}
//       onDelete={deleteShop}
//     />
//   );
// }

// function AdminDashboardRoute() {
//   const navigate = useNavigate();
//   const context = useDashboardContext() || {};

//   return (
//     <Admindashboard
//       onNavigate={navigate}
//       stats={context.stats}
//     />
//   );
// }

// function SectionPlaceholder({ title }) {
//   return (
//     <div className="rounded-xl border border-slate-200 bg-white p-8">
//       <h2 className="text-xl font-bold text-slate-800">
//         {title}
//       </h2>

//       <p className="mt-2 text-sm text-slate-500">
//         This section will be developed soon.
//       </p>
//     </div>
//   );
// }

// function DashboardRoutes() {
//   return (
//     <DashboardProvider>
//       <DashboardLayout />
//     </DashboardProvider>
//   );
// }

// function App() {
//   return (
//     <Routes>
//       <Route
//         path="/"
//         element={<Navigate to="/login" replace />}
//       />

//       <Route path="/login" element={<Login />} />
//       <Route path="/signup" element={<Signup />} />

//       <Route element={<DashboardRoutes />}>
        
//         <Route 
//          path="/shop-dashboard"
//          element={<Admindashboard/>} 
//         />
        
//         <Route element={<SuperAdminDashboard />}>
//           <Route
//             path="/dashboard"
//             element={<DashboardHomeRoute />}
//           />

//           <Route
//             path="/companies"
//             element={<CompanyManagement />}
//           />

//           <Route
//             path="/shops"
//             element={<ShopManagement />}
//           />

        
          
//           <Route
//             path="/inventory"
//             element={<Inventory />}
//           />

//           <Route
//             path="/payments"
//             element={<PaymentManagement />}
//           />

//           <Route
//             path="/features"
//             element={<FeatureManagement />}
//           />
//            <Route
//             path="/supports"
//             element={<SupportManagement />}
//           />

//           <Route
//             path="/users"
//             element={<SectionPlaceholder title="User Management" />}
//           />

//           <Route
//             path="/subscriptions"
//             element={<Subscriptions />}
//           />

//           <Route
//             path="/reports"
//             element={<SectionPlaceholder title="Reports" />}
//           />
          

//           <Route
//             path="/settings"
//             element={<SectionPlaceholder title="Settings" />}
//           />
//         </Route>
//       </Route>

//       <Route
//         path="*"
//         element={<Navigate to="/login" replace />}
//       />
//     </Routes>
//   );
// }

// export default App;




import { useState } from "react";

import {
  Routes,
  Route,
  Navigate,
  Outlet,
  useOutletContext,
  useLocation,
  useNavigate
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import SuperAdminDashboard from "./Components/SuperAdminDashboard";
import CompanyManagement from "./Components/CompanyManagement";
import ShopManagement from "./Components/ShopManagement";
import CategoryManagement from "./Components/CategoryManagement";

import Inventory from "./Inventory";
import PaymentManagement from "./Components/PaymentManagement";
import ProductManagement from "./Components/ProductManagement";
import FeatureManagement from "./Components/FeatureManagement";
import SupportManagement from "./Components/SupportManagement";
import Subscriptions from "./Components/Subscriptions";

import Navbar from "./Components/Navbar";


// import Navbar from "./Components/Navbar";


import Sidebar, { menuRoutes } from "./Components/Sidebar";
import Admindashboard from "./Components/Admindashboard";

import {
  DashboardProvider,
  useDashboardContext
} from "./Components/DashboardContext";


function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    openAddShop,
    globalSearch,
    setGlobalSearch,
    lowStockProducts
  } = useDashboardContext();

  const [sidebarOpen, setSidebarOpen] = useState(
    () => window.innerWidth >= 768
  );

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const activeMenu =
    Object.keys(menuRoutes).find(
      menu => menuRoutes[menu] === location.pathname
    ) || "Dashboard";

  return (
    <div className="min-h-screen bg-slate-50">

      {/* SIDEBAR */}
=======

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeMenu={activeMenu}
        navigate={navigate}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* MAIN CONTENT */}
      <div
  className={`min-h-screen transition-all duration-300 ${
    sidebarOpen
      ? isCollapsed
        ? "md:ml-[76px]"
        : "md:ml-[250px]"
      : ""
  }`}
>

        {/* NAVBAR */}
        <Navbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          globalSearch={globalSearch}
          setGlobalSearch={setGlobalSearch}
          openAddShop={openAddShop}
          navigate={navigate}
          notificationOpen={notificationOpen}
          setNotificationOpen={setNotificationOpen}
          lowStockProducts={lowStockProducts}
          profileOpen={profileOpen}
          setProfileOpen={setProfileOpen}
        />

        {/* PAGE CONTENT */}
        <main className="p-3 sm:p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
}


function DashboardHomeRoute() {
  const { renderDashboardHome } = useOutletContext();

  return renderDashboardHome();
}


function CompanyRoute() {
  const {
    companies,
    handleCompanySave,
    handleUseCompany
  } = useOutletContext();

  return (
    <CompanyManagement
      companies={companies}
      onSaveCompany={handleCompanySave}
      onUseCompany={handleUseCompany}
    />
  );
}


function ShopRoute() {
  const {
    shops,
    openAddShop,
    openEditShop,
    deleteShop
  } = useOutletContext();

  return (
    <ShopManagement
      shops={shops}
      onAdd={openAddShop}
      onEdit={openEditShop}
      onDelete={deleteShop}
    />
  );
}


function AdminDashboardRoute() {
  const navigate = useNavigate();
  const context = useDashboardContext() || {};

  return (
    <Admindashboard
      onNavigate={navigate}
      stats={context.stats}
    />
  );
}


function SectionPlaceholder({ title }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8">
      <h2 className="text-xl font-bold text-slate-800">
        {title}
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        This section will be developed soon.
      </p>
    </div>
  );
}


function DashboardRoutes() {
  return (
    <DashboardProvider>
      <DashboardLayout />
    </DashboardProvider>
  );
}


function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />


      <Route element={<DashboardRoutes />}>

        {/* ADMIN USER DASHBOARD */}
        <Route
          path="/shop-dashboard"
          element={<AdminDashboardRoute />}
        />

        {/* SUPER ADMIN ROUTES */}

        <Route
          path="/shop-dashboard"
          element={<Admindashboard />}
        />


        <Route element={<SuperAdminDashboard />}>

          <Route
            path="/dashboard"
            element={<DashboardHomeRoute />}
          />

          <Route
            path="/companies"
            element={<CompanyManagement />}
          />

          <Route
            path="/shops"
            element={<ShopManagement />}
          />

          <Route
            path="/inventory"
            element={<Inventory />}
          />

          <Route
            path="/users"
            element={<SectionPlaceholder title="User Management" />}
          />

          {/* Category Management */}
          <Route
            path="/categories"
            element={<CategoryManagement />}
          />

          <Route
            path="/payments"
            element={<PaymentManagement />}
          />

          <Route path=
          "/product-management"
           element={<ProductManagement  title= " Product Management" />} />

          <Route
            path="/features"
            element={<FeatureManagement />}
          />

          <Route

            path="/supports"
            element={<SupportManagement />}
          />

          <Route
            path="/users"
            element={<SectionPlaceholder title="User Management" />}
          />

          <Route
            path="/subscriptions"
            element={<Subscriptions />}
          />

          <Route
            path="/reports"
            element={<SectionPlaceholder title="Reports" />}
          />

          <Route
            path="/settings"
            element={<SectionPlaceholder title="Settings" />}
          />

        </Route>
      </Route>


      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

export default App;
