
// import { useState } from "react";
// import {
//   Wallet,
//   RefreshCcw,
//   CheckCircle,
//   XCircle,
//   Search,
//   IndianRupee,
//   Eye,
//   RotateCcw
// } from "lucide-react";

// const initialPayments = [
//   {
//     id: "TXN001",
//     shop: "Fashion Store",
//     customer: "Rahul Sharma",
//     amount: 2500,
//     method: "UPI",
//     date: "10 Dec 2026",
//     status: "Success"
//   },
//   {
//     id: "TXN002",
//     shop: "Electronics Hub",
//     customer: "Amit Kumar",
//     amount: 4500,
//     method: "Card",
//     date: "10 Dec 2026",
//     status: "Failed"
//   },
//   {
//     id: "TXN003",
//     shop: "Smart Mart",
//     customer: "Priya Singh",
//     amount: 1800,
//     method: "Net Banking",
//     date: "09 Dec 2026",
//     status: "Success"
//   },
//   {
//     id: "TXN004",
//     shop: "Fashion Store",
//     customer: "Vikas Yadav",
//     amount: 3200,
//     method: "UPI",
//     date: "08 Dec 2026",
//     status: "Refunded"
//   },
//   {
//     id: "TXN005",
//     shop: "Smart Mart",
//     customer: "Neha Verma",
//     amount: 1200,
//     method: "Card",
//     date: "07 Dec 2026",
//     status: "Success"
//   }
// ];

// function PaymentManagement() {
//   const [payments, setPayments] = useState(initialPayments);
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");

//   const totalPayments = payments
//     .filter(p => p.status === "Success")
//     .reduce((sum, p) => sum + p.amount, 0);

//   const totalRefunds = payments
//     .filter(p => p.status === "Refunded")
//     .reduce((sum, p) => sum + p.amount, 0);

//   const successful = payments.filter(
//     p => p.status === "Success"
//   ).length;

//   const failed = payments.filter(
//     p => p.status === "Failed"
//   ).length;

//   const filteredPayments = payments.filter(payment => {
//     const matchesSearch =
//       payment.id.toLowerCase().includes(search.toLowerCase()) ||
//       payment.shop.toLowerCase().includes(search.toLowerCase()) ||
//       payment.customer.toLowerCase().includes(search.toLowerCase());

//     const matchesFilter =
//       filter === "All" || payment.status === filter;

//     return matchesSearch && matchesFilter;
//   });

//   const handleRefund = (id) => {
//     const confirmed = window.confirm(
//       "Demo mode: Is transaction ko Refunded mark karna hai?"
//     );

//     if (!confirmed) return;

//     setPayments(prev =>
//       prev.map(payment =>
//         payment.id === id
//           ? { ...payment, status: "Refunded" }
//           : payment
//       )
//     );
//   };

//   const stats = [
//     {
//       title: "Total Payments",
//       value: `₹${totalPayments.toLocaleString("en-IN")}`,
//       icon: Wallet,
//       color: "text-blue-600",
//       bg: "bg-blue-50"
//     },
//     {
//       title: "Total Refunds",
//       value: `₹${totalRefunds.toLocaleString("en-IN")}`,
//       icon: RefreshCcw,
//       color: "text-orange-600",
//       bg: "bg-orange-50"
//     },
//     {
//       title: "Successful Payments",
//       value: successful,
//       icon: CheckCircle,
//       color: "text-green-600",
//       bg: "bg-green-50"
//     },
//     {
//       title: "Failed Transactions",
//       value: failed,
//       icon: XCircle,
//       color: "text-red-600",
//       bg: "bg-red-50"
//     }
//   ];

//   const statusStyle = {
//     Success: "bg-green-100 text-green-700",
//     Failed: "bg-red-100 text-red-700",
//     Refunded: "bg-orange-100 text-orange-700"
//   };

//   return (
//     <div className="space-y-6">

//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-800">
//             Payment Management
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Manage payments, refunds and failed transactions.
//           </p>
//         </div>

//         <div className="rounded-lg bg-orange-50 px-4 py-2 text-sm font-medium text-orange-600">
//           Transaction Overview
//         </div>
//       </div>

//       {/* Statistics */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         {stats.map((stat, index) => {
//           const Icon = stat.icon;

//           return (
//             <div
//               key={index}
//               className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm text-slate-500">
//                     {stat.title}
//                   </p>

//                   <h2 className="mt-2 text-2xl font-bold text-slate-800">
//                     {stat.value}
//                   </h2>
//                 </div>

//                 <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
//                   <Icon size={23} />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Transaction Table */}
//       <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

//         <div className="flex flex-col justify-between gap-4 border-b p-5 lg:flex-row lg:items-center">
//           <div>
//             <h2 className="text-lg font-bold text-slate-800">
//               Payment Transactions
//             </h2>
//             <p className="mt-1 text-sm text-slate-500">
//               View and manage all transactions.
//             </p>
//           </div>

//           <div className="flex flex-col gap-3 sm:flex-row">
//             <div className="relative">
//               <Search
//                 size={18}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />

//               <input
//                 type="text"
//                 placeholder="Search transaction..."
//                 value={search}
//                 onChange={e => setSearch(e.target.value)}
//                 className="w-full rounded-lg border py-2 pl-10 pr-3 text-sm outline-none focus:border-orange-400 sm:w-60"
//               />
//             </div>

//             <select
//               value={filter}
//               onChange={e => setFilter(e.target.value)}
//               className="rounded-lg border px-3 py-2 text-sm outline-none focus:border-orange-400"
//             >
//               <option value="All">All Payments</option>
//               <option value="Success">Successful</option>
//               <option value="Failed">Failed</option>
//               <option value="Refunded">Refunded</option>
//             </select>
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[850px] text-left text-sm">

//             <thead className="bg-slate-50 text-xs uppercase text-slate-500">
//               <tr>
//                 <th className="px-5 py-4">Transaction ID</th>
//                 <th className="px-5 py-4">Shop / Customer</th>
//                 <th className="px-5 py-4">Amount</th>
//                 <th className="px-5 py-4">Method</th>
//                 <th className="px-5 py-4">Date</th>
//                 <th className="px-5 py-4">Status</th>
//                 <th className="px-5 py-4">Action</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100">
//               {filteredPayments.map(payment => (
//                 <tr key={payment.id} className="hover:bg-slate-50">

//                   <td className="px-5 py-4 font-semibold text-slate-700">
//                     {payment.id}
//                   </td>

//                   <td className="px-5 py-4">
//                     <p className="font-medium text-slate-800">
//                       {payment.shop}
//                     </p>
//                     <p className="mt-1 text-xs text-slate-500">
//                       {payment.customer}
//                     </p>
//                   </td>

//                   <td className="px-5 py-4 font-semibold text-slate-800">
//                     ₹{payment.amount.toLocaleString("en-IN")}
//                   </td>

//                   <td className="px-5 py-4 text-slate-600">
//                     {payment.method}
//                   </td>

//                   <td className="px-5 py-4 text-slate-500">
//                     {payment.date}
//                   </td>

//                   <td className="px-5 py-4">
//                     <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[payment.status]}`}>
//                       {payment.status}
//                     </span>
//                   </td>

//                   <td className="px-5 py-4">
//                     {payment.status === "Success" ? (
//                       <button
//                         onClick={() => handleRefund(payment.id)}
//                         className="flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-800"
//                       >
//                         <RotateCcw size={14} />
//                         Refund
//                       </button>
//                     ) : (
//                       <span className="text-xs text-slate-400">
//                         No action
//                       </span>
//                     )}
//                   </td>

//                 </tr>
//               ))}

//               {filteredPayments.length === 0 && (
//                 <tr>
//                   <td colSpan="7" className="py-10 text-center text-slate-400">
//                     No transactions found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>

//           </table>
//         </div>

//         <div className="border-t px-5 py-4 text-sm text-slate-500">
//           Showing {filteredPayments.length} of {payments.length} transactions
//         </div>

//       </div>
//     </div>
//   );
// }

// export default PaymentManagement;




import { useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCcw,
  Search,
  Download,
  Eye,
  X,
  ChevronRight,
  ChevronLeft,
  CreditCard,
  Smartphone,
  Building2,
  RotateCcw,
  AlertCircle,
  Banknote,
  Receipt,
  CircleDollarSign,
  Store,
  ShieldCheck,
  Package
} from "lucide-react";

// Initial Payment Data
const initialPayments = [
  {
    id: "TXN1001",
    reference: "PAY-RAZ-92831",
    shop: "Fashion Store",
    customer: "Rahul Sharma",
    email: "rahul@example.com",
    amount: 2500,
    commission: 125,
    method: "UPI",
    gateway: "Razorpay",
    date: "2026-12-11",
    status: "Success",
    refund: 0,
    reason: "",
    paymentId: "pay_92831"
  },
  {
    id: "TXN1002",
    reference: "PAY-RAZ-92832",
    shop: "Electronics Hub",
    customer: "Amit Kumar",
    email: "amit@example.com",
    amount: 4500,
    commission: 225,
    method: "Card",
    gateway: "Razorpay",
    date: "2026-12-10",
    status: "Failed",
    refund: 0,
    reason: "Bank declined the transaction",
    paymentId: "pay_92832"
  },
  {
    id: "TXN1003",
    reference: "PAY-STR-92833",
    shop: "Smart Mart",
    customer: "Priya Singh",
    email: "priya@example.com",
    amount: 1800,
    commission: 90,
    method: "Net Banking",
    gateway: "Stripe",
    date: "2026-12-10",
    status: "Success",
    refund: 0,
    reason: "",
    paymentId: "pay_92833"
  },
  {
    id: "TXN1004",
    reference: "PAY-RAZ-92834",
    shop: "Fashion Store",
    customer: "Vikas Yadav",
    email: "vikas@example.com",
    amount: 3200,
    commission: 160,
    method: "UPI",
    gateway: "Razorpay",
    date: "2026-12-09",
    status: "Refunded",
    refund: 3200,
    reason: "Customer requested cancellation",
    paymentId: "pay_92834"
  },
  {
    id: "TXN1005",
    reference: "PAY-STR-92835",
    shop: "Smart Mart",
    customer: "Neha Verma",
    email: "neha@example.com",
    amount: 1200,
    commission: 60,
    method: "Card",
    gateway: "Stripe",
    date: "2026-12-09",
    status: "Success",
    refund: 0,
    reason: "",
    paymentId: "pay_92835"
  },
  {
    id: "TXN1006",
    reference: "PAY-RAZ-92836",
    shop: "Mobile World",
    customer: "Rohit Singh",
    email: "rohit@example.com",
    amount: 6500,
    commission: 325,
    method: "UPI",
    gateway: "Razorpay",
    date: "2026-12-08",
    status: "Pending",
    refund: 0,
    reason: "",
    paymentId: "pay_92836"
  },
  {
    id: "TXN1007",
    reference: "PAY-RAZ-92837",
    shop: "Fashion Store",
    customer: "Pooja Gupta",
    email: "pooja@example.com",
    amount: 2100,
    commission: 105,
    method: "Wallet",
    gateway: "Razorpay",
    date: "2026-12-08",
    status: "Success",
    refund: 0,
    reason: "",
    paymentId: "pay_92837"
  },
  {
    id: "TXN1008",
    reference: "PAY-STR-92838",
    shop: "Electronics Hub",
    customer: "Suresh Kumar",
    email: "suresh@example.com",
    amount: 8900,
    commission: 445,
    method: "Card",
    gateway: "Stripe",
    date: "2026-12-07",
    status: "Failed",
    refund: 0,
    reason: "Payment gateway timeout",
    paymentId: "pay_92838"
  },
  {
    id: "TXN1009",
    reference: "PAY-RAZ-92839",
    shop: "Smart Mart",
    customer: "Anjali Verma",
    email: "anjali@example.com",
    amount: 3400,
    commission: 170,
    method: "UPI",
    gateway: "Razorpay",
    date: "2026-12-06",
    status: "Success",
    refund: 0,
    reason: "",
    paymentId: "pay_92839"
  },
  {
    id: "TXN1010",
    reference: "PAY-RAZ-92840",
    shop: "Mobile World",
    customer: "Karan Yadav",
    email: "karan@example.com",
    amount: 5200,
    commission: 260,
    method: "Net Banking",
    gateway: "Razorpay",
    date: "2026-12-05",
    status: "Refunded",
    refund: 5200,
    reason: "Duplicate payment",
    paymentId: "pay_92840"
  },
  {
    id: "TXN1011",
    reference: "PAY-STR-92841",
    shop: "Fashion Store",
    customer: "Meena Sharma",
    email: "meena@example.com",
    amount: 1600,
    commission: 80,
    method: "UPI",
    gateway: "Stripe",
    date: "2026-12-04",
    status: "Success",
    refund: 0,
    reason: "",
    paymentId: "pay_92841"
  },
  {
    id: "TXN1012",
    reference: "PAY-RAZ-92842",
    shop: "Electronics Hub",
    customer: "Deepak Kumar",
    email: "deepak@example.com",
    amount: 7200,
    commission: 360,
    method: "Card",
    gateway: "Razorpay",
    date: "2026-12-03",
    status: "Pending",
    refund: 0,
    reason: "",
    paymentId: "pay_92842"
  }
];

// Settlement Data
const initialSettlements = [
  {
    id: "SET001",
    shop: "Fashion Store",
    amount: 18500,
    fee: 925,
    net: 17575,
    date: "2026-12-11",
    status: "Paid"
  },
  {
    id: "SET002",
    shop: "Electronics Hub",
    amount: 32000,
    fee: 1600,
    net: 30400,
    date: "2026-12-10",
    status: "Processing"
  },
  {
    id: "SET003",
    shop: "Smart Mart",
    amount: 12500,
    fee: 625,
    net: 11875,
    date: "2026-12-09",
    status: "Paid"
  },
  {
    id: "SET004",
    shop: "Mobile World",
    amount: 22000,
    fee: 1100,
    net: 20900,
    date: "2026-12-08",
    status: "Pending"
  }
];

// Helper Functions
const money = value =>
  `₹${Number(value).toLocaleString("en-IN")}`;

const formatDate = date =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

const statusClasses = {
  Success: "bg-green-50 text-green-700 ring-green-200",
  Failed: "bg-red-50 text-red-700 ring-red-200",
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Refunded: "bg-orange-50 text-orange-700 ring-orange-200",
  Paid: "bg-green-50 text-green-700 ring-green-200",
  Processing: "bg-blue-50 text-blue-700 ring-blue-200"
};

// Status Badge
function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
      statusClasses[status] || "bg-slate-100 text-slate-600 ring-slate-200"
    }`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// Statistics Card
function StatCard({ title, value, change, icon: Icon, color, bg, trend }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-2xl font-bold text-slate-800">{value}</h3>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
            {trend === "up" ? (
              <TrendingUp size={14} className="text-green-600" />
            ) : (
              <TrendingDown size={14} className="text-red-500" />
            )}
            <span className={trend === "up" ? "text-green-600" : "text-red-500"}>
              {change}
            </span>
            <span>vs previous period</span>
          </p>
        </div>
        <div className={`rounded-xl p-3 ${bg} ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function PaymentManagement() {
  const [payments, setPayments] = useState(initialPayments);
  const [settlements] = useState(initialSettlements);

  const [activeTab, setActiveTab] = useState("Overview");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");

  const [selectedPayment, setSelectedPayment] = useState(null);
  const [refundPayment, setRefundPayment] = useState(null);
  const [refundReason, setRefundReason] = useState("");
  const [refundAmount, setRefundAmount] = useState("");

  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");

  const pageSize = 6;

  // Statistics
  const stats = useMemo(() => {
    const successful = payments.filter(p => p.status === "Success");
    const failed = payments.filter(p => p.status === "Failed");
    const pending = payments.filter(p => p.status === "Pending");
    const refunded = payments.filter(p => p.status === "Refunded");

    const revenue = successful.reduce((sum, p) => sum + p.amount, 0);
    const refunds = refunded.reduce((sum, p) => sum + p.refund, 0);
    const commission = successful.reduce((sum, p) => sum + p.commission, 0);

    return {
      revenue,
      refunds,
      commission,
      net: revenue - commission,
      successful: successful.length,
      failed: failed.length,
      pending: pending.length,
      refunded: refunded.length,
      total: payments.length,
      successRate: payments.length
        ? Math.round((successful.length / payments.length) * 100)
        : 0
    };
  }, [payments]);

  // Filters
  const filteredPayments = useMemo(() => {
    let result = [...payments];

    if (activeTab === "Refunds") {
      result = result.filter(p => p.status === "Refunded");
    }

    if (activeTab === "Failed Payments") {
      result = result.filter(p => p.status === "Failed");
    }

    if (statusFilter !== "All") {
      result = result.filter(p => p.status === statusFilter);
    }

    if (methodFilter !== "All") {
      result = result.filter(p => p.method === methodFilter);
    }

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter(p =>
        [p.id, p.reference, p.shop, p.customer, p.email, p.paymentId]
          .some(value => value.toLowerCase().includes(term))
      );
    }

    if (dateFilter !== "All") {
      const days = Number(dateFilter);
      const cutoff = new Date("2026-12-11T00:00:00");
      cutoff.setDate(cutoff.getDate() - days);

      result = result.filter(p =>
        new Date(`${p.date}T00:00:00`) >= cutoff
      );
    }

    return result.sort((a, b) => b.date.localeCompare(a.date));
  }, [payments, activeTab, statusFilter, methodFilter, search, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / pageSize));

  const currentPayments = filteredPayments.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const tabs = [
    { name: "Overview", icon: Wallet },
    { name: "Transactions", icon: Receipt },
    { name: "Refunds", icon: RefreshCcw },
    { name: "Failed Payments", icon: AlertCircle },
    { name: "Settlements", icon: Banknote }
  ];

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setMethodFilter("All");
    setDateFilter("All");
    setPage(1);
  };

  const changeTab = name => {
    setActiveTab(name);
    resetFilters();
    setNotice("");
  };

  // Refund Handler
  const handleRefund = () => {
    const amount = Number(refundAmount);

    if (!refundPayment || !refundReason.trim()) {
      setNotice("Please select a refund reason.");
      return;
    }

    if (!amount || amount <= 0 || amount > refundPayment.amount) {
      setNotice("Please enter a valid refund amount.");
      return;
    }

    setPayments(prev =>
      prev.map(p =>
        p.id === refundPayment.id
          ? {
              ...p,
              status: "Refunded",
              refund: amount,
              reason: refundReason
            }
          : p
      )
    );

    setRefundPayment(null);
    setRefundReason("");
    setRefundAmount("");
    setNotice("Demo refund record updated successfully.");
  };

  // Retry Handler
  const handleRetry = id => {
    setNotice(
      `Demo only: Retry request prepared for ${id}. Real gateway retry requires backend integration.`
    );
  };

  // Export CSV
  const exportCSV = () => {
    const headers = [
      "Transaction ID",
      "Reference",
      "Shop",
      "Customer",
      "Amount",
      "Commission",
      "Method",
      "Gateway",
      "Date",
      "Status",
      "Refund",
      "Reason"
    ];

    const rows = filteredPayments.map(p => [
      p.id,
      p.reference,
      p.shop,
      p.customer,
      p.amount,
      p.commission,
      p.method,
      p.gateway,
      p.date,
      p.status,
      p.refund,
      p.reason
    ]);

    const csv = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "smartshop-payments.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Revenue Data
  const weeklyRevenue = [
    { day: "Mon", amount: 12000 },
    { day: "Tue", amount: 18000 },
    { day: "Wed", amount: 15000 },
    { day: "Thu", amount: 24000 },
    { day: "Fri", amount: 21000 },
    { day: "Sat", amount: 31000 },
    { day: "Sun", amount: 28000 }
  ];

  const maxRevenue = Math.max(...weeklyRevenue.map(d => d.amount));

  const topShops = [
    { name: "Fashion Store", amount: 48500 },
    { name: "Electronics Hub", amount: 36500 },
    { name: "Smart Mart", amount: 29400 },
    { name: "Mobile World", amount: 18200 }
  ];

  // Transaction Table
  const renderTransactionTable = () => (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      {/* Table Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
        <div>
          <h3 className="font-bold text-slate-800">Transaction Records</h3>
          <p className="mt-1 text-xs text-slate-500">
            Search and manage payment records.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="relative">
          <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search ID, shop, customer..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-orange-400"
          />
        </div>

        <select
          value={statusFilter}
          onChange={e => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-orange-400"
        >
          <option value="All">All Statuses</option>
          <option value="Success">Success</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
          <option value="Refunded">Refunded</option>
        </select>

        <select
          value={methodFilter}
          onChange={e => {
            setMethodFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-orange-400"
        >
          <option value="All">All Payment Methods</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="Net Banking">Net Banking</option>
          <option value="Wallet">Wallet</option>
        </select>

        <select
          value={dateFilter}
          onChange={e => {
            setDateFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-orange-400"
        >
          <option value="All">All Dates</option>
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-4">Transaction</th>
              <th className="px-5 py-4">Shop / Customer</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Method</th>
              <th className="px-5 py-4">Gateway</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {currentPayments.map(payment => (
              <tr key={payment.id} className="transition hover:bg-orange-50/30">

                <td className="px-5 py-4">
                  <p className="font-bold text-slate-800">{payment.id}</p>
                  <p className="mt-1 text-xs text-slate-400">{payment.reference}</p>
                </td>

                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-700">{payment.shop}</p>
                  <p className="mt-1 text-xs text-slate-500">{payment.customer}</p>
                </td>

                <td className="px-5 py-4 font-bold text-slate-800">
                  {money(payment.amount)}
                </td>

                <td className="px-5 py-4 text-slate-600">{payment.method}</td>
                <td className="px-5 py-4 text-slate-600">{payment.gateway}</td>
                <td className="px-5 py-4 text-slate-500">{formatDate(payment.date)}</td>

                <td className="px-5 py-4">
                  <StatusBadge status={payment.status} />
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">

                    <button
                      title="View details"
                      onClick={() => setSelectedPayment(payment)}
                      className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-orange-300 hover:text-orange-600"
                    >
                      <Eye size={16} />
                    </button>

                    {payment.status === "Success" && (
                      <button
                        title="Refund"
                        onClick={() => {
                          setRefundPayment(payment);
                          setRefundAmount(String(payment.amount));
                          setRefundReason("");
                          setNotice("");
                        }}
                        className="rounded-lg border border-slate-200 p-2 text-orange-600 hover:bg-orange-50"
                      >
                        <RotateCcw size={16} />
                      </button>
                    )}

                    {payment.status === "Failed" && (
                      <button
                        title="Retry payment"
                        onClick={() => handleRetry(payment.id)}
                        className="rounded-lg border border-slate-200 p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <RefreshCcw size={16} />
                      </button>
                    )}

                  </div>
                </td>
              </tr>
            ))}

            {currentPayments.length === 0 && (
              <tr>
                <td colSpan="8" className="px-5 py-12 text-center">
                  <Search size={30} className="mx-auto mb-2 text-slate-300" />
                  <p className="font-semibold text-slate-600">No transactions found</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Try changing your search or filters.
                  </p>

                  <button
                    onClick={resetFilters}
                    className="mt-3 text-sm font-semibold text-orange-600"
                  >
                    Clear filters
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row">
        <p className="text-xs text-slate-500">
          Showing {filteredPayments.length ? (page - 1) * pageSize + 1 : 0}–
          {Math.min(page * pageSize, filteredPayments.length)} of {filteredPayments.length} records
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="rounded-lg border p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-30"
          >
            <ChevronLeft size={17} />
          </button>

          <span className="px-2 text-sm font-semibold text-slate-700">
            {page} / {totalPages}
          </span>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage(p => p + 1)}
            className="rounded-lg border p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-30"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );

  // Overview
  const renderOverview = () => (
    <div className="space-y-6">

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Successful Revenue"
          value={money(stats.revenue)}
          change="+12.8%"
          icon={Wallet}
          color="text-green-600"
          bg="bg-green-50"
          trend="up"
        />

        <StatCard
          title="Net Platform Revenue"
          value={money(stats.net)}
          change="+8.4%"
          icon={CircleDollarSign}
          color="text-orange-600"
          bg="bg-orange-50"
          trend="up"
        />

        <StatCard
          title="Successful Payments"
          value={stats.successful}
          change="+9.2%"
          icon={CheckCircle2}
          color="text-blue-600"
          bg="bg-blue-50"
          trend="up"
        />

        <StatCard
          title="Failed Transactions"
          value={stats.failed}
          change="-2.1%"
          icon={XCircle}
          color="text-red-600"
          bg="bg-red-50"
          trend="down"
        />
      </div>

      {/* Revenue Analytics */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-800">Revenue Analytics</h3>
              <p className="mt-1 text-xs text-slate-500">Illustrative weekly revenue trend</p>
            </div>

            <span className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
              <TrendingUp size={13} className="mr-1 inline" />
              Weekly overview
            </span>
          </div>

          <div className="mt-7 flex h-52 items-end justify-between gap-3 border-b border-slate-100 px-2">
            {weeklyRevenue.map(item => (
              <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-[10px] font-medium text-slate-500">
                  {Math.round(item.amount / 1000)}k
                </span>

                <div
                  title={money(item.amount)}
                  className="w-full max-w-12 rounded-t-md bg-orange-400 transition-all hover:bg-orange-600"
                  style={{ height: `${(item.amount / maxRevenue) * 72}%` }}
                />

                <span className="text-xs text-slate-500">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Status */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-bold text-slate-800">Payment Status</h3>
          <p className="mt-1 text-xs text-slate-500">Transaction distribution</p>

          <div className="my-6 flex justify-center">
            <div
              className="grid h-36 w-36 place-items-center rounded-full"
              style={{
                background: `conic-gradient(#22c55e 0% ${stats.total ? stats.successful / stats.total * 100 : 0}%, #ef4444 ${stats.total ? stats.successful / stats.total * 100 : 0}% ${stats.total ? (stats.successful + stats.failed) / stats.total * 100 : 0}%, #fbbf24 ${stats.total ? (stats.successful + stats.failed) / stats.total * 100 : 0}% ${stats.total ? (stats.successful + stats.failed + stats.pending) / stats.total * 100 : 0}%, #fb923c ${stats.total ? (stats.successful + stats.failed + stats.pending) / stats.total * 100 : 0}% 100%)`
              }}
            >
              <div className="grid h-24 w-24 place-items-center rounded-full bg-white">
                <div className="text-center">
                  <p className="text-2xl font-extrabold text-slate-800">{stats.total}</p>
                  <p className="text-[10px] text-slate-500">Transactions</p>
                </div>
              </div>
            </div>
          </div>

          {[
            { name: "Success", value: stats.successful, color: "bg-green-500" },
            { name: "Failed", value: stats.failed, color: "bg-red-500" },
            { name: "Pending", value: stats.pending, color: "bg-amber-400" },
            { name: "Refunded", value: stats.refunded, color: "bg-orange-400" }
          ].map(item => (
            <div key={item.name} className="mb-3 flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-600">
                <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                {item.name}
              </span>
              <strong className="text-slate-800">{item.value}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* Top Shops */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-800">Top Performing Shops</h3>
            <p className="mt-1 text-xs text-slate-500">Illustrative revenue comparison</p>
          </div>
          <Store size={20} className="text-orange-500" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {topShops.map((shop, index) => (
            <div key={shop.name}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-slate-700">
                  {index + 1}. {shop.name}
                </span>
                <span className="text-sm font-bold text-slate-800">
                  {money(shop.amount)}
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-orange-400"
                  style={{ width: `${(shop.amount / 48500) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Extra Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total Refunds</p>
          <p className="mt-2 text-xl font-bold text-slate-800">{money(stats.refunds)}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Pending Payments</p>
          <p className="mt-2 text-xl font-bold text-slate-800">{stats.pending}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Platform Commission</p>
          <p className="mt-2 text-xl font-bold text-slate-800">{money(stats.commission)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-800">Recent Transactions</h3>
          <p className="mt-1 text-xs text-slate-500">Latest payment activity</p>
        </div>

        <button
          onClick={() => changeTab("Transactions")}
          className="text-sm font-semibold text-orange-600 hover:text-orange-700"
        >
          View all →
        </button>
      </div>

      {renderTransactionTable()}
    </div>
  );

  // Settlements
  const renderSettlements = () => (
    <div className="space-y-5">

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Settlement"
          value={money(settlements.reduce((s, p) => s + p.net, 0))}
          change="+6.5%"
          icon={Banknote}
          color="text-blue-600"
          bg="bg-blue-50"
          trend="up"
        />

        <StatCard
          title="Paid Settlements"
          value={settlements.filter(s => s.status === "Paid").length}
          change="+2"
          icon={CheckCircle2}
          color="text-green-600"
          bg="bg-green-50"
          trend="up"
        />

        <StatCard
          title="Awaiting Settlement"
          value={settlements.filter(s => s.status !== "Paid").length}
          change="2 pending"
          icon={Clock}
          color="text-amber-600"
          bg="bg-amber-50"
          trend="down"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b p-5">
          <h3 className="font-bold text-slate-800">Shop Settlements</h3>
          <p className="mt-1 text-xs text-slate-500">
            Track shop payouts, platform fees and settlement status.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Settlement ID</th>
                <th className="px-5 py-4">Shop</th>
                <th className="px-5 py-4">Gross Amount</th>
                <th className="px-5 py-4">Platform Fee</th>
                <th className="px-5 py-4">Net Payout</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {settlements.map(s => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-slate-700">{s.id}</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{s.shop}</td>
                  <td className="px-5 py-4">{money(s.amount)}</td>
                  <td className="px-5 py-4 text-red-600">{money(s.fee)}</td>
                  <td className="px-5 py-4 font-bold text-slate-800">{money(s.net)}</td>
                  <td className="px-5 py-4 text-slate-500">{formatDate(s.date)}</td>
                  <td className="px-5 py-4"><StatusBadge status={s.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex gap-3">
          <AlertCircle size={19} className="shrink-0 text-blue-600" />
          <div>
            <h4 className="text-sm font-bold text-blue-900">Settlement information</h4>
            <p className="mt-1 text-xs leading-5 text-blue-800">
              Settlement entries are sample records. Actual shop payouts require
              verified bank details, backend records and payment gateway integration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-8">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Super Admin</span>
            <ChevronRight size={13} />
            <span className="text-orange-600">Payments</span>
          </div>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-800">
            Payment Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor transactions, refunds, payment failures and shop settlements.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Download size={17} />
          Export Transactions
        </button>
      </div>

      {/* Demo Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
        <AlertCircle size={19} className="mt-0.5 shrink-0 text-amber-600" />

        <div>
          <p className="text-sm font-bold text-amber-900">
            Demo payment environment
          </p>

          <p className="mt-1 text-xs leading-5 text-amber-800">
            This dashboard currently uses sample data. Refund and retry actions
            update only the local UI, not actual bank or gateway transactions.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex min-w-max gap-1 p-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const selected = activeTab === tab.name;

            return (
              <button
                key={tab.name}
                onClick={() => changeTab(tab.name)}
                className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  selected
                    ? "bg-orange-500 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-orange-600"
                }`}
              >
                <Icon size={17} />
                {tab.name}

                {tab.name === "Failed Payments" && stats.failed > 0 && (
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    selected
                      ? "bg-white/20 text-white"
                      : "bg-red-100 text-red-600"
                  }`}>
                    {stats.failed}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Notice Message */}
      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
          <span>{notice}</span>
          <button onClick={() => setNotice("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* Tab Content */}
      {activeTab === "Overview" && renderOverview()}

      {(activeTab === "Transactions" ||
        activeTab === "Refunds" ||
        activeTab === "Failed Payments") && (
        <div className="space-y-4">
          {activeTab !== "Transactions" && (
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-slate-800">{activeTab}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {activeTab === "Refunds"
                  ? "View and manage refunded transactions."
                  : "Review failed transactions and retry requests."}
              </p>
            </div>
          )}

          {renderTransactionTable()}
        </div>
      )}

      {activeTab === "Settlements" && renderSettlements()}

      {/* Transaction Details Modal */}
      {selectedPayment && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-3 sm:p-5"
          onClick={() => setSelectedPayment(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={e => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-5">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Transaction Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Complete payment information
                </p>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-5">

              {/* Transaction Summary */}
              <div className="flex flex-col justify-between gap-4 rounded-xl bg-orange-50 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm text-orange-700">Transaction Amount</p>
                  <h2 className="mt-1 text-3xl font-extrabold text-slate-800">
                    {money(selectedPayment.amount)}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedPayment.id}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs text-slate-500">Payment Status</p>
                  <StatusBadge status={selectedPayment.status} />
                </div>
              </div>

              {/* Details Grid: Mobile Vertical / Desktop Horizontal */}
              <div>
                <h3 className="mb-4 font-bold text-slate-800">
                  Payment Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                  {[
                    ["Transaction ID", selectedPayment.id],
                    ["Payment Reference", selectedPayment.reference],
                    ["Gateway Payment ID", selectedPayment.paymentId],
                    ["Shop Name", selectedPayment.shop],
                    ["Customer Name", selectedPayment.customer],
                    ["Customer Email", selectedPayment.email],
                    ["Payment Method", selectedPayment.method],
                    ["Payment Gateway", selectedPayment.gateway],
                    ["Transaction Date", formatDate(selectedPayment.date)],
                    ["Transaction Amount", money(selectedPayment.amount)],
                    ["Platform Commission", money(selectedPayment.commission)],
                    ["Refund Amount", money(selectedPayment.refund)]
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <p className="text-xs text-slate-500">{label}</p>
                      <p className="mt-2 break-words text-sm font-semibold text-slate-800">
                        {value}
                      </p>
                    </div>
                  ))}

                </div>
              </div>

              {/* Reason */}
              {selectedPayment.reason && (
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Transaction Reason</p>
                  <p className="mt-2 text-sm font-medium text-slate-700">
                    {selectedPayment.reason}
                  </p>
                </div>
              )}

              {/* Modal Footer */}
              <div className="flex justify-end border-t pt-4">
                <button
                  onClick={() => setSelectedPayment(null)}
                  className="rounded-lg bg-slate-100 px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Responsive Refund Modal */}
      {refundPayment && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-3 sm:p-5"
          onClick={() => {
            setRefundPayment(null);
            setNotice("");
          }}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={e => e.stopPropagation()}
          >

            {/* Refund Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-5">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Create Refund Record
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Transaction ID: {refundPayment.id}
                </p>
              </div>

              <button
                onClick={() => {
                  setRefundPayment(null);
                  setNotice("");
                }}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">

              {/* Payment Summary */}
              <div className="flex flex-col justify-between gap-4 rounded-xl bg-orange-50 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-medium text-orange-700">
                    Original Payment Amount
                  </p>

                  <h2 className="mt-2 text-3xl font-extrabold text-slate-800">
                    {money(refundPayment.amount)}
                  </h2>
                </div>

                <div>
                  <p className="mb-2 text-xs text-slate-500">
                    Current Payment Status
                  </p>
                  <StatusBadge status={refundPayment.status} />
                </div>
              </div>

              {/* Refund Form */}
              <div>
                <h4 className="mb-4 font-bold text-slate-800">
                  Refund Information
                </h4>

                {/* Desktop 2 Columns / Mobile 1 Column */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Refund Amount
                    </label>

                    <input
                      type="number"
                      min="1"
                      max={refundPayment.amount}
                      value={refundAmount}
                      onChange={e => setRefundAmount(e.target.value)}
                      placeholder="Enter refund amount"
                      className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />

                    <p className="mt-2 text-xs text-slate-400">
                      Maximum Refund: {money(refundPayment.amount)}
                    </p>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Refund Reason
                    </label>

                    <select
                      value={refundReason}
                      onChange={e => {
                        setRefundReason(e.target.value);
                        setNotice("");
                      }}
                      className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    >
                      <option value="">Select a reason</option>
                      <option value="Customer requested cancellation">
                        Customer requested cancellation
                      </option>
                      <option value="Duplicate payment">
                        Duplicate payment
                      </option>
                      <option value="Product unavailable">
                        Product unavailable
                      </option>
                      <option value="Incorrect order">
                        Incorrect order
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* Validation Message */}
              {notice && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {notice}
                </div>
              )}

              {/* Demo Warning */}
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-start gap-2">
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-600" />

                  <p className="text-xs leading-5 text-amber-800">
                    Demo only: Confirming this will update the local transaction
                    record. It will not transfer actual money to the customer.
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">

                <button
                  onClick={() => {
                    setRefundPayment(null);
                    setNotice("");
                  }}
                  className="rounded-lg border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  onClick={handleRefund}
                  className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600"
                >
                  Confirm Demo Refund
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default PaymentManagement;
