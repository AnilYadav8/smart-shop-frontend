import React, { useMemo, useState } from "react";
import {
  Calendar,
  FileText,
  Repeat,
  Gift,
  ShieldCheck,
  Layers,
  Clock,
  LifeBuoy,
  Hash,
  X,
  TrendingUp,
  Info,
  UserCheck,
  Users,
  ShoppingCart,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";

const TOP_CARD_THEMES = [
  {
    id: "total-sales",
    title: "Total Sales",
    change: "+22%",
    positive: true,
    icon: FileText,
    cardStyle: {
      background: "linear-gradient(135deg, #fffaf5 0%, #ffedd5 100%)",
      border: "1px solid #fdba74",
      boxShadow: "0 4px 14px -6px rgba(234, 88, 12, 0.14)",
    },
    titleColor: "#9a3412",
    valueColor: "#431407",
    iconBoxStyle: {
      backgroundColor: "#ffedd5",
      border: "1px solid #fb923c",
      color: "#ea580c",
    },
  },
  {
    id: "total-sales-return",
    title: "Total Sales Return",
    change: "-22%",
    positive: false,
    icon: Repeat,
    cardStyle: {
      background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
      border: "1px solid #cbd5e1",
      boxShadow: "0 4px 14px -6px rgba(15, 23, 42, 0.1)",
    },
    titleColor: "#334155",
    valueColor: "#0f172a",
    iconBoxStyle: {
      backgroundColor: "#e2e8f0",
      border: "1px solid #94a3b8",
      color: "#0f172a",
    },
  },
  {
    id: "total-purchase",
    title: "Total Purchase",
    change: "+22%",
    positive: true,
    icon: Gift,
    cardStyle: {
      background: "linear-gradient(135deg, #f5fdfc 0%, #ccfbf1 100%)",
      border: "1px solid #5eead4",
      boxShadow: "0 4px 14px -6px rgba(13, 148, 136, 0.12)",
    },
    titleColor: "#115e59",
    valueColor: "#042f2e",
    iconBoxStyle: {
      backgroundColor: "#ccfbf1",
      border: "1px solid #2dd4bf",
      color: "#0f766e",
    },
  },
  {
    id: "total-purchase-return",
    title: "Total Purchase Return",
    change: "+22%",
    positive: true,
    icon: ShieldCheck,
    cardStyle: {
      background: "linear-gradient(135deg, #f5f9ff 0%, #dbeafe 100%)",
      border: "1px solid #93c5fd",
      boxShadow: "0 4px 14px -6px rgba(37, 99, 235, 0.12)",
    },
    titleColor: "#1e40af",
    valueColor: "#172554",
    iconBoxStyle: {
      backgroundColor: "#dbeafe",
      border: "1px solid #60a5fa",
      color: "#1d4ed8",
    },
  },
];

const DETAIL_CARD_CONFIGS = [
  {
    id: "profit",
    title: "Profit",
    change: "+35%",
    positive: true,
    comparisonText: "vs Last Month",
    summary:
      "Net profit calculated from completed sales minus cost of goods sold and operational adjustments for the selected date.",
    icon: Layers,
    badgeBg: "#ecfdf5",
    badgeColor: "#059669",
    iconBg: "#d1fae5",
    iconColor: "#047857",
  },
  {
    id: "invoice-due",
    title: "Invoice Due",
    change: "-19%",
    positive: false,
    comparisonText: "vs Last Month",
    summary:
      "Pending customer and supplier invoice balances scheduled or due for settlement on the selected date.",
    icon: Clock,
    badgeBg: "#fff1f2",
    badgeColor: "#e11d48",
    iconBg: "#ffe4e6",
    iconColor: "#be123c",
  },
  {
    id: "total-expenses",
    title: "Total Expenses",
    change: "+41%",
    positive: true,
    comparisonText: "vs Last Month",
    summary:
      "Daily operating, utility, logistics, and miscellaneous expenses recorded for the selected date.",
    icon: LifeBuoy,
    badgeBg: "#ecfdf5",
    badgeColor: "#059669",
    iconBg: "#fce7f3",
    iconColor: "#be185d",
  },
  {
    id: "total-payment-returns",
    title: "Total Payment Returns",
    change: "-20%",
    positive: false,
    comparisonText: "vs Last Month",
    summary:
      "Refunds and payment reversals processed on orders or supplier settlements for the selected date.",
    icon: Hash,
    badgeBg: "#fff1f2",
    badgeColor: "#e11d48",
    iconBg: "#ede9fe",
    iconColor: "#6d28d9",
  },
];

const RANGE_OPTIONS = ["1D", "1W", "1M", "3M", "6M", "1Y"];

const CHART_DATA_BY_RANGE = {
  "1Y": {
    totalPurchase: "49K",
    totalSales: "38K",
    bars: [
      { label: "Jan", purchase: 22, sales: 13 },
      { label: "Feb", purchase: 41, sales: 24 },
      { label: "Mar", purchase: 22, sales: 10 },
      { label: "Apr", purchase: 29, sales: 15 },
      { label: "May", purchase: 46, sales: 28 },
      { label: "Jun", purchase: 36, sales: 16 },
      { label: "Jul", purchase: 18, sales: 11 },
      { label: "Aug", purchase: 31, sales: 20 },
      { label: "Sep", purchase: 58, sales: 47 },
      { label: "Oct", purchase: 21, sales: 5 },
      { label: "Nov", purchase: 45, sales: 33 },
      { label: "Dec", purchase: 33, sales: 18 },
    ],
  },
  "6M": {
    totalPurchase: "28K",
    totalSales: "21K",
    bars: [
      { label: "Jul", purchase: 18, sales: 11 },
      { label: "Aug", purchase: 31, sales: 20 },
      { label: "Sep", purchase: 58, sales: 47 },
      { label: "Oct", purchase: 21, sales: 5 },
      { label: "Nov", purchase: 45, sales: 33 },
      { label: "Dec", purchase: 33, sales: 18 },
    ],
  },
  "3M": {
    totalPurchase: "16K",
    totalSales: "12K",
    bars: [
      { label: "Oct", purchase: 21, sales: 5 },
      { label: "Nov", purchase: 45, sales: 33 },
      { label: "Dec", purchase: 33, sales: 18 },
    ],
  },
  "1M": {
    totalPurchase: "8.4K",
    totalSales: "6.2K",
    bars: [
      { label: "Wk 1", purchase: 28, sales: 19 },
      { label: "Wk 2", purchase: 38, sales: 27 },
      { label: "Wk 3", purchase: 32, sales: 22 },
      { label: "Wk 4", purchase: 42, sales: 30 },
    ],
  },
  "1W": {
    totalPurchase: "3.1K",
    totalSales: "2.4K",
    bars: [
      { label: "Mon", purchase: 18, sales: 12 },
      { label: "Tue", purchase: 24, sales: 17 },
      { label: "Wed", purchase: 30, sales: 21 },
      { label: "Thu", purchase: 22, sales: 16 },
      { label: "Fri", purchase: 36, sales: 25 },
      { label: "Sat", purchase: 40, sales: 29 },
      { label: "Sun", purchase: 20, sales: 14 },
    ],
  },
  "1D": {
    totalPurchase: "1.2K",
    totalSales: "940",
    bars: [
      { label: "9AM", purchase: 12, sales: 8 },
      { label: "11AM", purchase: 20, sales: 15 },
      { label: "1PM", purchase: 26, sales: 19 },
      { label: "3PM", purchase: 22, sales: 17 },
      { label: "5PM", purchase: 32, sales: 24 },
      { label: "7PM", purchase: 18, sales: 14 },
    ],
  },
};

const CUSTOMER_PERIOD_STATS = {
  Today: {
    firstTime: "5.5K",
    firstTimeBadge: "+25%",
    returnCount: "3.5K",
    returnBadge: "+21%",
    firstRingPct: 72,
    returnRingPct: 54,
  },
  "This Week": {
    firstTime: "18.2K",
    firstTimeBadge: "+19%",
    returnCount: "11.4K",
    returnBadge: "+16%",
    firstRingPct: 78,
    returnRingPct: 60,
  },
  "This Month": {
    firstTime: "64.0K",
    firstTimeBadge: "+31%",
    returnCount: "42.8K",
    returnBadge: "+24%",
    firstRingPct: 84,
    returnRingPct: 66,
  },
};

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatButtonDate(date) {
  const weekday = date.toLocaleDateString("en-US", { weekday: "short" });
  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleDateString("en-US", { month: "short" });
  const year = date.getFullYear();
  return `${weekday}, ${day} ${month}, ${year}`;
}

function formatFullDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatCurrency(amount) {
  return `$${amount.toLocaleString("en-US")}`;
}

function formatCurrencyDecimal(amount) {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function getRecordsForDate(date, todayDate) {
  const normalizedSelected = startOfDay(date);
  const normalizedToday = startOfDay(todayDate);

  if (isSameDay(normalizedSelected, normalizedToday)) {
    return {
      isToday: true,
      ordersLabel: "200+ Orders, Today",
      topValues: {
        "total-sales": "$0",
        "total-sales-return": "$0",
        "total-purchase": "$0",
        "total-purchase-return": "$0",
      },
      detailValues: {
        profit: {
          cardValue: "$0",
          todayValue: "$0.00",
          metrics: [
            { label: "Gross Margin", value: "0.0%" },
            { label: "Completed Orders Today", value: "0" },
            { label: "Net Adjustments", value: "$0.00" },
          ],
        },
        "invoice-due": {
          cardValue: "$0",
          todayValue: "$0.00",
          metrics: [
            { label: "Invoices Due Today", value: "0" },
            { label: "Overdue Balance", value: "$0.00" },
            { label: "Collected Today", value: "$0.00" },
          ],
        },
        "total-expenses": {
          cardValue: "$0",
          todayValue: "$0.00",
          metrics: [
            { label: "Expense Entries Today", value: "0" },
            { label: "Highest Category", value: "None" },
            { label: "Approved Vouchers", value: "0" },
          ],
        },
        "total-payment-returns": {
          cardValue: "$0",
          todayValue: "$0.00",
          metrics: [
            { label: "Refunds Issued Today", value: "0" },
            { label: "Pending Reversals", value: "0" },
            { label: "Refund Rate", value: "0.0%" },
          ],
        },
      },
    };
  }

  const seed =
    normalizedSelected.getFullYear() * 10000 +
    (normalizedSelected.getMonth() + 1) * 100 +
    normalizedSelected.getDate();

  const sales = 1400 + (seed % 3800);
  const salesReturn = 80 + (seed % 420);
  const purchase = 1100 + ((seed * 3) % 3400);
  const purchaseReturn = 60 + ((seed * 5) % 280);
  const profit = Math.max(250, Math.round(sales * 0.28 - salesReturn * 0.4));
  const invoiceDue = 320 + ((seed * 7) % 1900);
  const expenses = 180 + ((seed * 11) % 950);
  const paymentReturns = 50 + ((seed * 13) % 360);
  const ordersCount = 35 + (seed % 145);
  const categories = ["Logistics", "Utilities", "Packaging", "Supplies"];

  return {
    isToday: false,
    ordersLabel: `${ordersCount} Orders on ${formatButtonDate(normalizedSelected)}`,
    topValues: {
      "total-sales": formatCurrency(sales),
      "total-sales-return": formatCurrency(salesReturn),
      "total-purchase": formatCurrency(purchase),
      "total-purchase-return": formatCurrency(purchaseReturn),
    },
    detailValues: {
      profit: {
        cardValue: formatCurrency(profit),
        todayValue: formatCurrencyDecimal(profit),
        metrics: [
          { label: "Gross Margin", value: `${(18 + (seed % 16)).toFixed(1)}%` },
          { label: "Completed Orders", value: `${ordersCount}` },
          { label: "Net Adjustments", value: formatCurrencyDecimal(profit * 0.05) },
        ],
      },
      "invoice-due": {
        cardValue: formatCurrency(invoiceDue),
        todayValue: formatCurrencyDecimal(invoiceDue),
        metrics: [
          { label: "Invoices Due", value: `${2 + (seed % 12)}` },
          { label: "Overdue Balance", value: formatCurrencyDecimal(invoiceDue * 0.3) },
          { label: "Collected", value: formatCurrencyDecimal(sales * 0.65) },
        ],
      },
      "total-expenses": {
        cardValue: formatCurrency(expenses),
        todayValue: formatCurrencyDecimal(expenses),
        metrics: [
          { label: "Expense Entries", value: `${1 + (seed % 9)}` },
          { label: "Highest Category", value: categories[seed % categories.length] },
          { label: "Approved Vouchers", value: `${1 + (seed % 8)}` },
        ],
      },
      "total-payment-returns": {
        cardValue: formatCurrency(paymentReturns),
        todayValue: formatCurrencyDecimal(paymentReturns),
        metrics: [
          { label: "Refunds Issued", value: `${1 + (seed % 6)}` },
          { label: "Pending Reversals", value: `${seed % 3}` },
          { label: "Refund Rate", value: `${(1.2 + (seed % 4) * 0.6).toFixed(1)}%` },
        ],
      },
    },
  };
}

function buildCalendarCells(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    cells.push({
      date: new Date(year, month - 1, daysInPrevMonth - i),
      inCurrentMonth: false,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      date: new Date(year, month, day),
      inCurrentMonth: true,
    });
  }

  while (cells.length % 7 !== 0) {
    const nextDay = cells.length - (firstDayOfMonth + daysInMonth) + 1;
    cells.push({
      date: new Date(year, month + 1, nextDay),
      inCurrentMonth: false,
    });
  }

  return cells;
}

export default function Admindashboard() {
  const todayDate = useMemo(() => startOfDay(new Date()), []);
  const [selectedDate, setSelectedDate] = useState(() => todayDate);
  const [viewMonth, setViewMonth] = useState(
    () => new Date(todayDate.getFullYear(), todayDate.getMonth(), 1)
  );
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedRange, setSelectedRange] = useState("1Y");
  const [customerPeriod, setCustomerPeriod] = useState("Today");

  const todayButtonLabel = formatButtonDate(todayDate);
  const selectedButtonLabel = formatButtonDate(selectedDate);
  const selectedFullLabel = formatFullDate(selectedDate);
  const isViewingToday = isSameDay(selectedDate, todayDate);

  const dailyRecords = useMemo(
    () => getRecordsForDate(selectedDate, todayDate),
    [selectedDate, todayDate]
  );

  const calendarCells = useMemo(() => buildCalendarCells(viewMonth), [viewMonth]);

  const topCards = useMemo(
    () =>
      TOP_CARD_THEMES.map((theme) => ({
        ...theme,
        value: dailyRecords.topValues[theme.id] ?? "$0",
      })),
    [dailyRecords]
  );

  const detailCards = useMemo(
    () =>
      DETAIL_CARD_CONFIGS.map((cfg) => {
        const record = dailyRecords.detailValues[cfg.id];
        return {
          ...cfg,
          value: record ? record.cardValue : "$0",
          todayValue: record ? record.todayValue : "$0.00",
          modalHeading: dailyRecords.isToday
            ? `Today's ${cfg.title}`
            : `${cfg.title} (${selectedButtonLabel})`,
          todayLabel: dailyRecords.isToday
            ? `Today's ${cfg.title}`
            : `${cfg.title} for ${selectedButtonLabel}`,
          metrics: record ? record.metrics : [],
        };
      }),
    [dailyRecords, selectedButtonLabel]
  );

  const activeModalItem = useMemo(() => {
    if (!selectedItem) return null;
    return detailCards.find((d) => d.id === selectedItem.id) || selectedItem;
  }, [selectedItem, detailCards]);

  const chartData = CHART_DATA_BY_RANGE[selectedRange] || CHART_DATA_BY_RANGE["1Y"];
  const customerStats =
    CUSTOMER_PERIOD_STATS[customerPeriod] || CUSTOMER_PERIOD_STATS.Today;

  const yTicks = ["60K", "50K", "40K", "30K", "20K", "10K", "0"];
  const maxScale = 60;

  const outerRadius = 56;
  const innerRadius = 42;
  const outerCircumference = 2 * Math.PI * outerRadius;
  const innerCircumference = 2 * Math.PI * innerRadius;
  const outerOffset =
    outerCircumference * (1 - customerStats.firstRingPct / 100);
  const innerOffset =
    innerCircumference * (1 - customerStats.returnRingPct / 100);

  const handleSelectCalendarDate = (date) => {
    const normalized = startOfDay(date);
    setSelectedDate(normalized);
    setViewMonth(new Date(normalized.getFullYear(), normalized.getMonth(), 1));
    setCalendarOpen(false);
  };

  const handleJumpToToday = () => {
    setSelectedDate(todayDate);
    setViewMonth(new Date(todayDate.getFullYear(), todayDate.getMonth(), 1));
    setCalendarOpen(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        padding: "20px 24px",
        fontFamily:
          "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        color: "#0f172a",
        overflowX: "hidden",
      }}
    >
      {/* Header Row */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "14px",
          marginBottom: "20px",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "26px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#0f172a",
            }}
          >
            Welcome, Admin
          </h1>
          <p
            style={{
              margin: "4px 0 0",
              fontSize: "13.5px",
              color: "#64748b",
            }}
          >
            You have{" "}
            <span style={{ color: "#f97316", fontWeight: 600 }}>
              {dailyRecords.ordersLabel}
            </span>
          </p>
        </div>

        {/* Single Calendar Button on Right Side */}
        <div style={{ position: "relative" }}>
          <button
            type="button"
            aria-expanded={calendarOpen}
            aria-label="Open calendar to view previous dates or months"
            onClick={() => setCalendarOpen((prev) => !prev)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#ffffff",
              border: calendarOpen ? "1px solid #ea580c" : "1px solid #e2e8f0",
              borderRadius: "10px",
              padding: "8px 13px",
              fontSize: "13px",
              fontWeight: 600,
              color: "#1e293b",
              boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
              cursor: "pointer",
            }}
          >
            <Calendar size={15} color="#ea580c" />
            <span>{selectedButtonLabel}</span>
            <ChevronDown
              size={14}
              color="#64748b"
              style={{
                transform: calendarOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.15s ease",
              }}
            />
          </button>

          {/* Full Interactive Calendar Popover */}
          {calendarOpen && (
            <div
              role="dialog"
              aria-label="Full Calendar"
              style={{
                position: "absolute",
                top: "calc(100% + 8px)",
                right: 0,
                width: "320px",
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "14px",
                boxShadow: "0 18px 36px rgba(15, 23, 42, 0.16)",
                padding: "14px",
                zIndex: 40,
              }}
            >
              {/* Month & Year Navigation */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() =>
                    setViewMonth(
                      (prev) =>
                        new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                    )
                  }
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0",
                    backgroundColor: "#f8fafc",
                    color: "#334155",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <ChevronLeft size={15} />
                </button>

                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  {viewMonth.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </div>

                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() =>
                    setViewMonth(
                      (prev) =>
                        new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                    )
                  }
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0",
                    backgroundColor: "#f8fafc",
                    color: "#334155",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              {/* Weekday Headers */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gap: "4px",
                  marginBottom: "6px",
                  textAlign: "center",
                }}
              >
                {WEEKDAY_LABELS.map((day) => (
                  <div
                    key={day}
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#64748b",
                      padding: "4px 0",
                    }}
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Days Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gap: "4px",
                }}
              >
                {calendarCells.map(({ date, inCurrentMonth }) => {
                  const isSelected = isSameDay(date, selectedDate);
                  const isTodayCell = isSameDay(date, todayDate);

                  let bg = "transparent";
                  let color = inCurrentMonth ? "#1e293b" : "#94a3b8";
                  let border = "1px solid transparent";

                  if (isSelected) {
                    bg = "#ea580c";
                    color = "#ffffff";
                    border = "1px solid #ea580c";
                  } else if (isTodayCell) {
                    bg = "#fff7ed";
                    color = "#c2410c";
                    border = "1px solid #fdba74";
                  }

                  return (
                    <button
                      key={date.toISOString()}
                      type="button"
                      onClick={() => handleSelectCalendarDate(date)}
                      style={{
                        height: "34px",
                        borderRadius: "8px",
                        border,
                        backgroundColor: bg,
                        color,
                        fontSize: "12px",
                        fontWeight: isSelected || isTodayCell ? 700 : 500,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>

              {/* Footer Actions inside Calendar */}
              <div
                style={{
                  marginTop: "10px",
                  paddingTop: "10px",
                  borderTop: "1px solid #f1f5f9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                }}
              >
                <span style={{ fontSize: "11px", color: "#64748b" }}>
                  Today: {todayButtonLabel}
                </span>

                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  {!isViewingToday && (
                    <button
                      type="button"
                      onClick={handleJumpToToday}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        border: "1px solid #fed7aa",
                        backgroundColor: "#fff7ed",
                        color: "#c2410c",
                        borderRadius: "7px",
                        padding: "4px 8px",
                        fontSize: "11px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      <RotateCcw size={11} />
                      Today
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setCalendarOpen(false)}
                    style={{
                      border: "1px solid #e2e8f0",
                      backgroundColor: "#f8fafc",
                      color: "#334155",
                      borderRadius: "7px",
                      padding: "4px 8px",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Top 4 Compact Summary Cards in One Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: "12px",
          marginBottom: "18px",
          overflowX: "hidden",
        }}
      >
        {topCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <div
              key={card.id}
              style={{
                ...card.cardStyle,
                minWidth: 0,
                borderRadius: "12px",
                padding: "13px 14px",
                display: "flex",
                alignItems: "center",
                gap: "11px",
                transition: "transform 0.18s ease, box-shadow 0.18s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  ...card.iconBoxStyle,
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <IconComponent size={19} strokeWidth={2} />
              </div>

              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: card.titleColor,
                    marginBottom: "4px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {card.title}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontSize: "19px",
                      fontWeight: 700,
                      color: card.valueColor,
                      letterSpacing: "-0.02em",
                      lineHeight: 1.1,
                    }}
                  >
                    {card.value}
                  </span>
                  <span
                    style={{
                      fontSize: "10.5px",
                      fontWeight: 700,
                      padding: "2px 6px",
                      borderRadius: "999px",
                      backgroundColor: card.positive ? "#dcfce7" : "#fee2e2",
                      color: card.positive ? "#15803d" : "#b91c1c",
                    }}
                  >
                    {card.change}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom 4 Detail Cards with "View All" */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "16px",
          marginBottom: "20px",
        }}
      >
        {detailCards.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.id}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "14px",
                padding: "18px 20px",
                boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "23px",
                      fontWeight: 700,
                      color: "#0f172a",
                      lineHeight: 1.2,
                    }}
                  >
                    {item.value}
                  </div>
                  <div
                    style={{
                      marginTop: "5px",
                      fontSize: "13.5px",
                      fontWeight: 500,
                      color: "#64748b",
                    }}
                  >
                    {item.title}
                  </div>
                </div>

                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    backgroundColor: item.iconBg,
                    color: item.iconColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <IconComponent size={19} />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  paddingTop: "2px",
                }}
              >
                <div style={{ fontSize: "12.5px", color: "#64748b" }}>
                  <span
                    style={{
                      color: item.positive ? "#10b981" : "#f43f5e",
                      fontWeight: 600,
                      marginRight: "4px",
                    }}
                  >
                    {item.change}
                  </span>
                  {item.comparisonText}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  style={{
                    background: "none",
                    border: "none",
                    padding: "2px 0",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    color: "#1e293b",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                    cursor: "pointer",
                  }}
                >
                  View All
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lower Analytics Row: Sales & Purchase + Right Column */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.45fr) minmax(0, 1fr)",
          gap: "18px",
          alignItems: "start",
        }}
      >
        {/* Left: Sales & Purchase Card */}
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "20px 22px",
            boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              marginBottom: "18px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "8px",
                  backgroundColor: "#fff7ed",
                  border: "1px solid #fed7aa",
                  color: "#ea580c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ShoppingCart size={15} />
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#0f172a",
                }}
              >
                Sales &amp; Purchase
              </h2>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              {RANGE_OPTIONS.map((range) => {
                const active = selectedRange === range;
                return (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setSelectedRange(range)}
                    style={{
                      border: "none",
                      borderRadius: "6px",
                      padding: "5px 9px",
                      fontSize: "11.5px",
                      fontWeight: 700,
                      cursor: "pointer",
                      backgroundColor: active ? "#ea580c" : "transparent",
                      color: active ? "#ffffff" : "#475569",
                      transition: "background-color 0.15s ease",
                    }}
                  >
                    {range}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "28px",
              backgroundColor: "#f8fafc",
              border: "1px solid #f1f5f9",
              borderRadius: "10px",
              padding: "12px 16px",
              marginBottom: "18px",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                  color: "#64748b",
                  fontWeight: 500,
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "999px",
                    backgroundColor: "#cbd5e1",
                  }}
                />
                Total Purchase
              </div>
              <div
                style={{
                  marginTop: "4px",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#0f172a",
                }}
              >
                {chartData.totalPurchase}
              </div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                  color: "#64748b",
                  fontWeight: 500,
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "999px",
                    backgroundColor: "#f97316",
                  }}
                />
                Total Sales
              </div>
              <div
                style={{
                  marginTop: "4px",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#0f172a",
                }}
              >
                {chartData.totalSales}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "34px minmax(0, 1fr)",
              gap: "10px",
              alignItems: "stretch",
              height: "230px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                fontSize: "11px",
                color: "#64748b",
                textAlign: "right",
                paddingBottom: "22px",
              }}
            >
              {yTicks.map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>

            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "8px",
                paddingBottom: "22px",
                borderBottom: "1px solid #e2e8f0",
              }}
            >
              {chartData.bars.map((bar) => {
                const purchasePct = Math.min(
                  100,
                  Math.max(8, (bar.purchase / maxScale) * 100)
                );
                const salesPct = Math.min(
                  100,
                  Math.max(6, (bar.sales / maxScale) * 100)
                );

                return (
                  <div
                    key={bar.label}
                    style={{
                      flex: 1,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      position: "relative",
                    }}
                    title={`${bar.label}: Purchase ${bar.purchase}K | Sales ${bar.sales}K`}
                  >
                    <div
                      style={{
                        width: "100%",
                        maxWidth: "24px",
                        height: "100%",
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "center",
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: `${purchasePct}%`,
                          backgroundColor: "#ffedd5",
                          borderRadius: "6px 6px 0 0",
                          position: "relative",
                          display: "flex",
                          alignItems: "flex-end",
                        }}
                      >
                        <div
                          style={{
                            width: "100%",
                            height: `${Math.min(
                              100,
                              (salesPct / purchasePct) * 100
                            )}%`,
                            backgroundColor: "#f59e0b",
                            borderRadius: "6px 6px 0 0",
                          }}
                        />
                      </div>
                    </div>

                    <span
                      style={{
                        position: "absolute",
                        bottom: "-20px",
                        fontSize: "11px",
                        color: "#64748b",
                        fontWeight: 500,
                      }}
                    >
                      {bar.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Overall Information + Customers Overview */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "18px 20px",
              boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "14px",
              }}
            >
              <Info size={16} color="#2563eb" />
              <h2
                style={{
                  margin: 0,
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#0f172a",
                }}
              >
                Overall Information
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "10px",
              }}
            >
              <div
                style={{
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  padding: "12px 10px",
                  textAlign: "center",
                }}
              >
                <UserCheck
                  size={17}
                  color="#0284c7"
                  style={{ margin: "0 auto 6px" }}
                />
                <div style={{ fontSize: "11.5px", color: "#64748b" }}>
                  Suppliers
                </div>
                <div
                  style={{
                    marginTop: "3px",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  6987
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  padding: "12px 10px",
                  textAlign: "center",
                }}
              >
                <Users
                  size={17}
                  color="#ea580c"
                  style={{ margin: "0 auto 6px" }}
                />
                <div style={{ fontSize: "11.5px", color: "#64748b" }}>
                  Customer
                </div>
                <div
                  style={{
                    marginTop: "3px",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  4896
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  padding: "12px 10px",
                  textAlign: "center",
                }}
              >
                <ShoppingCart
                  size={17}
                  color="#0f766e"
                  style={{ margin: "0 auto 6px" }}
                />
                <div style={{ fontSize: "11.5px", color: "#64748b" }}>
                  Orders
                </div>
                <div
                  style={{
                    marginTop: "3px",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  487
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "18px 20px",
              boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                marginBottom: "14px",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#0f172a",
                }}
              >
                Customers Overview
              </h2>

              <div style={{ position: "relative", display: "inline-flex" }}>
                <select
                  aria-label="Customers Overview Period"
                  value={customerPeriod}
                  onChange={(e) => setCustomerPeriod(e.target.value)}
                  style={{
                    appearance: "none",
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "5px 26px 5px 10px",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#334155",
                    cursor: "pointer",
                  }}
                >
                  <option value="Today">Today</option>
                  <option value="This Week">This Week</option>
                  <option value="This Month">This Month</option>
                </select>
                <ChevronDown
                  size={13}
                  color="#64748b"
                  style={{
                    position: "absolute",
                    right: "8px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
              }}
            >
              <svg
                width="132"
                height="132"
                viewBox="0 0 132 132"
                style={{ flexShrink: 0 }}
              >
                <circle
                  cx="66"
                  cy="66"
                  r={outerRadius}
                  fill="none"
                  stroke="#ffedd5"
                  strokeWidth="9"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={outerRadius}
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={outerCircumference}
                  strokeDashoffset={outerOffset}
                  transform="rotate(-90 66 66)"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={innerRadius}
                  fill="none"
                  stroke="#ccfbf1"
                  strokeWidth="8"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={innerRadius}
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={innerCircumference}
                  strokeDashoffset={innerOffset}
                  transform="rotate(-90 66 66)"
                />
              </svg>

              <div
                style={{
                  flex: 1,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "12px",
                  textAlign: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "#0f172a",
                    }}
                  >
                    {customerStats.firstTime}
                  </div>
                  <div
                    style={{
                      marginTop: "2px",
                      fontSize: "12px",
                      color: "#ea580c",
                      fontWeight: 600,
                    }}
                  >
                    First Time
                  </div>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "6px",
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "2px 7px",
                      borderRadius: "999px",
                      backgroundColor: "#dcfce7",
                      color: "#15803d",
                    }}
                  >
                    {customerStats.firstTimeBadge}
                  </span>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "#0f172a",
                    }}
                  >
                    {customerStats.returnCount}
                  </div>
                  <div
                    style={{
                      marginTop: "2px",
                      fontSize: "12px",
                      color: "#0d9488",
                      fontWeight: 600,
                    }}
                  >
                    Return
                  </div>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "6px",
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "2px 7px",
                      borderRadius: "999px",
                      backgroundColor: "#ccfbf1",
                      color: "#0f766e",
                    }}
                  >
                    {customerStats.returnBadge}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popup Modal for "View All" */}
      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="view-all-modal-title"
          onClick={() => setSelectedItem(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.5)",
            backdropFilter: "blur(2px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            zIndex: 50,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "460px",
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 20px 40px rgba(15, 23, 42, 0.2)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "18px 22px",
                borderBottom: "1px solid #e2e8f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div>
                <h2
                  id="view-all-modal-title"
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  {activeModalItem.modalHeading}
                </h2>
                <p
                  style={{
                    margin: "4px 0 0",
                    fontSize: "12.5px",
                    color: "#64748b",
                  }}
                >
                  Date: {selectedFullLabel}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setSelectedItem(null)}
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0",
                  backgroundColor: "#f8fafc",
                  color: "#475569",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: "20px 22px" }}>
              <div
                style={{
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "16px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#64748b",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  {activeModalItem.todayLabel}
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "30px",
                      fontWeight: 800,
                      color: "#0f172a",
                    }}
                  >
                    {activeModalItem.todayValue}
                  </span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "12px",
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      backgroundColor: activeModalItem.badgeBg,
                      color: activeModalItem.badgeColor,
                    }}
                  >
                    <TrendingUp size={13} />
                    {activeModalItem.change} {activeModalItem.comparisonText}
                  </span>
                </div>
              </div>

              <p
                style={{
                  margin: "0 0 16px",
                  fontSize: "13.5px",
                  lineHeight: 1.55,
                  color: "#475569",
                }}
              >
                {activeModalItem.summary}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "10px",
                  marginBottom: "20px",
                }}
              >
                {activeModalItem.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    style={{
                      border: "1px solid #e2e8f0",
                      borderRadius: "10px",
                      padding: "10px",
                      backgroundColor: "#ffffff",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#64748b",
                        marginBottom: "4px",
                      }}
                    >
                      {metric.label}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#0f172a",
                      }}
                    >
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  style={{
                    backgroundColor: "#0f172a",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 18px",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}