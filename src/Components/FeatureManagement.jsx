
// import { useState } from "react";
// import {
//   Search,
//   Package,
//   Users,
//   BarChart3,
//   CreditCard,
//   ShoppingCart,
//   Bell,
//   ShieldCheck,
//   CheckCircle,
//   XCircle,
//   ToggleLeft,
//   ToggleRight
// } from "lucide-react";

// // Demo feature data
// const initialFeatures = [
//   {
//     id: 1,
//     name: "Inventory Management",
//     description: "Manage products, stock and inventory.",
//     category: "Management",
//     plan: "All Plans",
//     icon: Package,
//     active: true
//   },
//   {
//     id: 2,
//     name: "Staff Management",
//     description: "Manage employees and staff permissions.",
//     category: "Management",
//     plan: "Pro",
//     icon: Users,
//     active: true
//   },
//   {
//     id: 3,
//     name: "Reports & Analytics",
//     description: "View business reports and sales analytics.",
//     category: "Analytics",
//     plan: "Pro",
//     icon: BarChart3,
//     active: true
//   },
//   {
//     id: 4,
//     name: "Online Payments",
//     description: "Accept and manage online payments.",
//     category: "Payments",
//     plan: "Enterprise",
//     icon: CreditCard,
//     active: false
//   },
//   {
//     id: 5,
//     name: "Order Management",
//     description: "Track and manage customer orders.",
//     category: "Management",
//     plan: "All Plans",
//     icon: ShoppingCart,
//     active: true
//   },
//   {
//     id: 6,
//     name: "Notifications",
//     description: "Get alerts about important activities.",
//     category: "Communication",
//     plan: "All Plans",
//     icon: Bell,
//     active: false
//   }
// ];

// function FeatureManagement() {
//   const [features, setFeatures] = useState(initialFeatures);
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");

//   // Feature ON/OFF
//   const toggleFeature = (id) => {
//     setFeatures((previousFeatures) =>
//       previousFeatures.map((feature) =>
//         feature.id === id
//           ? { ...feature, active: !feature.active }
//           : feature
//       )
//     );
//   };

//   // Search and category filter
//   const filteredFeatures = features.filter((feature) => {
//     const matchesSearch = feature.name
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     const matchesCategory =
//       category === "All" || feature.category === category;

//     return matchesSearch && matchesCategory;
//   });

//   const activeCount = features.filter(
//     (feature) => feature.active
//   ).length;

//   const inactiveCount = features.length - activeCount;

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 md:p-7">

//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//             Feature Management
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Manage and control SmartShop platform features.
//           </p>
//         </div>

//         <div className="flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-3 rounded-xl">
//           <ShieldCheck size={20} />
//           <span className="font-semibold text-sm">
//             Super Admin Control
//           </span>
//         </div>
//       </div>

//       {/* Statistics */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">

//         <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
//           <div className="flex justify-between items-center">
//             <p className="text-gray-500 text-sm">Total Features</p>
//             <Package className="text-blue-500" />
//           </div>
//           <h2 className="text-3xl font-bold mt-3 text-gray-800">
//             {features.length}
//           </h2>
//           <p className="text-xs text-gray-400 mt-1">
//             Available on platform
//           </p>
//         </div>

//         <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
//           <div className="flex justify-between items-center">
//             <p className="text-gray-500 text-sm">Active Features</p>
//             <CheckCircle className="text-green-500" />
//           </div>
//           <h2 className="text-3xl font-bold mt-3 text-green-600">
//             {inactiveCount}
//           </h2>
//           <p className="text-xs text-gray-400 mt-1">
//             Currently Active
//           </p>
//         </div>

// <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
//           <div className="flex justify-between items-center">
//             <p className="text-gray-500 text-sm">Enabled Features</p>
//             <XCircle className="text-red-500" />
//           </div>
//           <h2 className="text-3xl font-bold mt-3 text-red-500">
//             {activeCount}
//           </h2>
//           <p className="text-xs text-gray-400 mt-1">
//             Currently enabled
//           </p>
//         </div>

        
//       </div>

//       {/* Search and Filter */}
//       <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
//         <div className="flex flex-col md:flex-row gap-3">

//           <div className="relative flex-1">
//             <Search
//               size={19}
//               className="absolute left-3 top-3 text-gray-400"
//             />
//             <input
//               type="text"
//               placeholder="Search features..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:ring-2 focus:ring-orange-400"
//             />
//           </div>

//           <select
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             className="border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-orange-400"
//           >
//             <option value="All">All Categories</option>
//             <option value="Management">Management</option>
//             <option value="Analytics">Analytics</option>
//             <option value="Payments">Payments</option>
//             <option value="Communication">Communication</option>
//           </select>

//         </div>
//       </div>

//       {/* Feature Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

//         {filteredFeatures.map((feature) => {
//           const Icon = feature.icon;

//           return (
//             <div
//               key={feature.id}
//               className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition"
//             >

//               <div className="flex justify-between items-start">

//                 <div className="bg-orange-50 text-orange-600 p-3 rounded-xl">
//                   <Icon size={25} />
//                 </div>

//                 <span
//                   className={`text-xs font-semibold px-3 py-1 rounded-full ${
//                     feature.active
//                       ? "bg-green-100 text-green-700"
//                       : "bg-red-100 text-red-600"
//                   }`}
//                 >
//                   {feature.active ? "Active" : "Disabled"}
//                 </span>

//               </div>

//               <h3 className="text-lg font-bold text-gray-800 mt-4">
//                 {feature.name}
//               </h3>

//               <p className="text-sm text-gray-500 mt-2 min-h-10">
//                 {feature.description}
//               </p>

//               <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">

//                 <div>
//                   <p className="text-xs text-gray-400">Category</p>
//                   <p className="text-sm font-medium text-gray-700">
//                     {feature.category}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-xs text-gray-400">Plan</p>
//                   <p className="text-sm font-medium text-gray-700">
//                     {feature.plan}
//                   </p>
//                 </div>

//               </div>

//               <button
//                 onClick={() => toggleFeature(feature.id)}
//                 className={`w-full mt-5 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold transition ${
//                   feature.active
//                     ? "bg-red-50 text-red-600 hover:bg-red-100"
//                     : "bg-green-50 text-green-600 hover:bg-green-100"
//                 }`}
//               >
//                 {feature.active ? (
//                   <>
//                     <ToggleRight size={21} />
//                     Disable Feature
//                   </>
//                 ) : (
//                   <>
//                     <ToggleLeft size={21} />
//                     Enable Feature
//                   </>
//                 )}
//               </button>

//             </div>
//           );
//         })}

//       </div>

//       {/* Empty Search Result */}
//       {filteredFeatures.length === 0 && (
//         <div className="bg-white rounded-2xl p-10 text-center mt-5">
//           <Package size={35} className="mx-auto text-gray-300" />
//           <h3 className="font-semibold text-gray-700 mt-3">
//             No features found
//           </h3>
//           <p className="text-sm text-gray-400 mt-1">
//             Try another search or category.
//           </p>
//         </div>
//       )}

//     </div>
//   );
// }

// export default FeatureManagement;



import { useState } from "react";

import {
  Search,
  Package,
  Users,
  BarChart3,
  CreditCard,
  ShoppingCart,
  Bell,
  ShieldCheck,
  CheckCircle,
  XCircle,
  ToggleLeft,
  ToggleRight
} from "lucide-react";

// Initial Feature Data
const initialFeatures = [
  {
    id: 1,
    name: "Inventory Management",
    description: "Manage products, stock and inventory.",
    category: "Management",
    plan: "All Plans",
    icon: Package,
    active: true
  },
  {
    id: 2,
    name: "Staff Management",
    description: "Manage employees and staff permissions.",
    category: "Management",
    plan: "Pro",
    icon: Users,
    active: true
  },
  {
    id: 3,
    name: "Reports & Analytics",
    description: "View business reports and sales analytics.",
    category: "Analytics",
    plan: "Pro",
    icon: BarChart3,
    active: true
  },
  {
    id: 4,
    name: "Online Payments",
    description: "Accept and manage online payments.",
    category: "Payments",
    plan: "Enterprise",
    icon: CreditCard,
    active: false
  },
  {
    id: 5,
    name: "Order Management",
    description: "Track and manage customer orders.",
    category: "Management",
    plan: "All Plans",
    icon: ShoppingCart,
    active: true
  },
  {
    id: 6,
    name: "Notifications",
    description: "Get alerts about important activities.",
    category: "Communication",
    plan: "All Plans",
    icon: Bell,
    active: false
  }
];

function FeatureManagement() {
  const [features, setFeatures] = useState(initialFeatures);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Enable Feature
  const enableFeature = (id) => {
    setFeatures((prev) =>
      prev.map((feature) =>
        feature.id === id
          ? { ...feature, active: true }
          : feature
      )
    );
  };

  // Disable Feature
  const disableFeature = (id) => {
    setFeatures((prev) =>
      prev.map((feature) =>
        feature.id === id
          ? { ...feature, active: false }
          : feature
      )
    );
  };

  // Search and Category Filter
  const filteredFeatures = features.filter((feature) => {
    const matchesSearch = feature.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || feature.category === category;

    return matchesSearch && matchesCategory;
  });

  // Statistics
  const totalFeatures = features.length;

  const activeCount = features.filter(
    (feature) => feature.active === true
  ).length;

  const inactiveCount = features.filter(
    (feature) => feature.active === false
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Feature Management
          </h1>

          <p className="text-gray-500 mt-1">
            Manage and control SmartShop platform features.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-3 rounded-xl">
          <ShieldCheck size={20} />
          <span className="font-semibold text-sm">
            Super Admin Control
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">

        {/* Total Features */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <p className="text-gray-500 text-sm">Total Features</p>
            <Package className="text-blue-500" />
          </div>

          <h2 className="text-3xl font-bold mt-3 text-gray-800">
            {totalFeatures}
          </h2>

          <p className="text-xs text-gray-400 mt-1">
            Available on platform
          </p>
        </div>

        {/* Active Features */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <p className="text-gray-500 text-sm">Active Features</p>
            <CheckCircle className="text-green-500" />
          </div>

          <h2 className="text-3xl font-bold mt-3 text-green-600">
            {activeCount}
          </h2>

          <p className="text-xs text-gray-400 mt-1">
            Currently enabled
          </p>
        </div>

        {/* Disabled Features */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <p className="text-gray-500 text-sm">Disabled Features</p>
            <XCircle className="text-red-500" />
          </div>

          <h2 className="text-3xl font-bold mt-3 text-red-500">
            {inactiveCount}
          </h2>

          <p className="text-xs text-gray-400 mt-1">
            Currently disabled
          </p>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
        <div className="flex flex-col md:flex-row gap-3">

          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search features..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="All">All Categories</option>
            <option value="Management">Management</option>
            <option value="Analytics">Analytics</option>
            <option value="Payments">Payments</option>
            <option value="Communication">Communication</option>
          </select>

        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {filteredFeatures.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.id}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition"
            >

              {/* Icon and Status */}
              <div className="flex justify-between items-start">

                <div className="bg-orange-50 text-orange-600 p-3 rounded-xl">
                  <Icon size={25} />
                </div>

                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    feature.active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {feature.active ? "Active" : "Disabled"}
                </span>

              </div>

              {/* Feature Information */}
              <h3 className="text-lg font-bold text-gray-800 mt-4">
                {feature.name}
              </h3>

              <p className="text-sm text-gray-500 mt-2 min-h-10">
                {feature.description}
              </p>

              {/* Category and Plan */}
              <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">

                <div>
                  <p className="text-xs text-gray-400">Category</p>
                  <p className="text-sm font-medium text-gray-700">
                    {feature.category}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Plan</p>
                  <p className="text-sm font-medium text-gray-700">
                    {feature.plan}
                  </p>
                </div>

              </div>

              {/* Enable / Disable Button */}
              <button
                type="button"
                onClick={() => {
                  if (feature.active === true) {
                    disableFeature(feature.id);
                  } else {
                    enableFeature(feature.id);
                  }
                }}
                className={`w-full mt-5 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold transition cursor-pointer ${
                  feature.active === true
                    ? 
                    "bg-green-50 text-green-600 hover:bg-green-100":"bg-red-50 text-red-600 hover:bg-red-100"
                }`}
              >
                {feature.active === true ? (
                  <>
                    <ToggleRight size={21} />
                   Enable Feature
                  </>
                ) : (
                  <>
                    <ToggleLeft size={21} />
                    
                     Disable Feature
                  </>
                )}
              </button>

            </div>
          );
        })}

      </div>

      {/* Empty Search Result */}
      {filteredFeatures.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center mt-5">
          <Package size={35} className="mx-auto text-gray-300" />

          <h3 className="font-semibold text-gray-700 mt-3">
            No features found
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Try another search or category.
          </p>
        </div>
      )}

    </div>
  );
}

export default FeatureManagement;
