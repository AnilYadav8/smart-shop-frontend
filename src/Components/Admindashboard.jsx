import React, { useEffect, useMemo, useRef, useState } from "react";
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
import "./Admindashboard.css";

const TOP_CARD_THEMES = [
  {
    id: "total-sales",
    title: "Total Sales",
    change: "+22%",
    positive: true,
    icon: FileText,
    variant: "sales",
  },
  {
    id: "total-sales-return",
    title: "Total Sales Return",
    change: "-22%",
    positive: false,
    icon: Repeat,
    variant: "sales-return",
  },
  {
    id: "total-purchase",
    title: "Total Purchase",
    change: "+22%",
    positive: true,
    icon: Gift,
    variant: "purchase",
  },
  {
    id: "total-purchase-return",
    title: "Total Purchase Return",
    change: "+22%",
    positive: true,
    icon: ShieldCheck,
    variant: "purchase-return",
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
    variant: "profit",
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
    variant: "invoice-due",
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
    variant: "expenses",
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
    variant: "payment-returns",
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
const MONTH_LABELS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];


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
          {
            label: "Net Adjustments",
            value: formatCurrencyDecimal(profit * 0.05),
          },
        ],
      },
      "invoice-due": {
        cardValue: formatCurrency(invoiceDue),
        todayValue: formatCurrencyDecimal(invoiceDue),
        metrics: [
          { label: "Invoices Due", value: `${2 + (seed % 12)}` },
          {
            label: "Overdue Balance",
            value: formatCurrencyDecimal(invoiceDue * 0.3),
          },
          { label: "Collected", value: formatCurrencyDecimal(sales * 0.65) },
        ],
      },
      "total-expenses": {
        cardValue: formatCurrency(expenses),
        todayValue: formatCurrencyDecimal(expenses),
        metrics: [
          { label: "Expense Entries", value: `${1 + (seed % 9)}` },
          {
            label: "Highest Category",
            value: categories[seed % categories.length],
          },
          { label: "Approved Vouchers", value: `${1 + (seed % 8)}` },
        ],
      },
      "total-payment-returns": {
        cardValue: formatCurrency(paymentReturns),
        todayValue: formatCurrencyDecimal(paymentReturns),
        metrics: [
          { label: "Refunds Issued", value: `${1 + (seed % 6)}` },
          { label: "Pending Reversals", value: `${seed % 3}` },
          {
            label: "Refund Rate",
            value: `${(1.2 + (seed % 4) * 0.6).toFixed(1)}%`,
          },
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
      const [yearMenuOpen, setYearMenuOpen] = useState(false);
  const calendarPickerRef = useRef(null);
  const yearMenuRef = useRef(null);
  const activeYearBtnRef = useRef(null);

  const currentYear = todayDate.getFullYear();
  const currentMonth = todayDate.getMonth();
  const isAtOrAfterCurrentMonth =
    viewMonth.getFullYear() > currentYear ||
    (viewMonth.getFullYear() === currentYear &&
      viewMonth.getMonth() >= currentMonth);

  useEffect(() => {
    if (!calendarOpen) {
      setYearMenuOpen(false);
      return;
    }

    const handleOutsideCalendarClick = (e) => {
      if (
        calendarPickerRef.current &&
        !calendarPickerRef.current.contains(e.target)
      ) {
        setCalendarOpen(false);
        setYearMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideCalendarClick);
    return () =>
      document.removeEventListener("mousedown", handleOutsideCalendarClick);
  }, [calendarOpen]);

  useEffect(() => {
    if (!yearMenuOpen) return;
    activeYearBtnRef.current?.scrollIntoView({ block: "center" });

    const handleOutsideClick = (e) => {
      if (yearMenuRef.current && !yearMenuRef.current.contains(e.target)) {
        setYearMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [yearMenuOpen]);



  const todayButtonLabel = formatButtonDate(todayDate);
  const selectedButtonLabel = formatButtonDate(selectedDate);
  const selectedFullLabel = formatFullDate(selectedDate);
  const isViewingToday = isSameDay(selectedDate, todayDate);

  const dailyRecords = useMemo(
    () => getRecordsForDate(selectedDate, todayDate),
    [selectedDate, todayDate]
  );

  const calendarCells = useMemo(() => buildCalendarCells(viewMonth), [viewMonth]);
      const yearOptions = useMemo(() => {
    const centerYear = viewMonth.getFullYear();
    const maxYear = Math.min(centerYear, currentYear);
    const minYear = maxYear - 50;
    const list = [];
    for (let y = currentYear; y >= minYear; y--) list.push(y);
    return list;
  }, [viewMonth, currentYear]);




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

  const chartData =
    CHART_DATA_BY_RANGE[selectedRange] || CHART_DATA_BY_RANGE["1Y"];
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
    if (normalized > todayDate) return;
    setSelectedDate(normalized);
    setViewMonth(new Date(normalized.getFullYear(), normalized.getMonth(), 1));
    setYearMenuOpen(false);
  };

  const handleJumpToToday = () => {
    setSelectedDate(todayDate);
    setViewMonth(new Date(todayDate.getFullYear(), todayDate.getMonth(), 1));
    setYearMenuOpen(false);
  };



  return (
    <div className="dashboard-page">
      {/* Header Row */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Welcome, Admin</h1>
          <p className="dashboard-subtitle">
            You have{" "}
            <span className="dashboard-orders-highlight">
              {dailyRecords.ordersLabel}
            </span>
          </p>
        </div>

                {/* Single Calendar Button on Right Side */}
        <div className="calendar-picker" ref={calendarPickerRef}>

          <button
            type="button"
            aria-expanded={calendarOpen}
            aria-label="Open calendar to view previous dates or months"
            onClick={() => setCalendarOpen((prev) => !prev)}
            className={`calendar-trigger ${calendarOpen ? "is-open" : ""}`}
          >
            <Calendar size={15} className="calendar-trigger-icon" />
            <span>{selectedButtonLabel}</span>
            <ChevronDown
              size={14}
              className={`calendar-chevron ${calendarOpen ? "is-open" : ""}`}
            />
          </button>

          {calendarOpen && (
            <div
              role="dialog"
              aria-label="Full Calendar"
              className="calendar-popover"
            >
              <div className="calendar-nav">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() =>
                    setViewMonth(
                      (prev) =>
                        new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                    )
                  }
                  className="calendar-nav-btn"
                >
                  <ChevronLeft size={15} />
                </button>

                                <div className="calendar-selects">
                                    <div className="calendar-select-wrap">
                    <select
                      aria-label="Select month"
                      value={
                        viewMonth.getFullYear() === currentYear &&
                        viewMonth.getMonth() > currentMonth
                          ? currentMonth
                          : viewMonth.getMonth()
                      }
                      onChange={(e) => {
                        const nextMonth = Number(e.target.value);
                        if (
                          viewMonth.getFullYear() === currentYear &&
                          nextMonth > currentMonth
                        ) {
                          return;
                        }
                        setViewMonth(
                          (prev) => new Date(prev.getFullYear(), nextMonth, 1)
                        );
                      }}
                      className="calendar-select"
                    >
                      {MONTH_LABELS.map((label, idx) => {
                        const isFutureMonth =
                          viewMonth.getFullYear() === currentYear &&
                          idx > currentMonth;
                        return (
                          <option
                            key={label}
                            value={idx}
                            disabled={isFutureMonth}
                          >
                            {label}
                          </option>
                        );
                      })}
                    </select>
                    <ChevronDown size={12} className="calendar-select-icon" />
                  </div>


                                  <div className="calendar-select-wrap" ref={yearMenuRef}>
                  <button
                    type="button"
                    aria-label="Select year"
                    aria-expanded={yearMenuOpen}
                    onClick={() => setYearMenuOpen((prev) => !prev)}
                    className="calendar-select calendar-year-btn"
                  >
                    <span>{viewMonth.getFullYear()}</span>
                    <ChevronDown size={12} className="calendar-select-icon" />
                  </button>

                  {yearMenuOpen && (
                    <div
                      role="listbox"
                      aria-label="Year options"
                      className="calendar-year-menu"
                    >
                                            <input
                        key={viewMonth.getFullYear()}
                        type="number"
                        aria-label="Jump to year"
                        max={currentYear}
                        defaultValue={Math.min(
                          viewMonth.getFullYear(),
                          currentYear
                        )}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            const parsed = parseInt(e.currentTarget.value, 10);
                            if (!Number.isNaN(parsed)) {
                              const clampedYear = Math.min(parsed, currentYear);
                              const nextMonth =
                                clampedYear === currentYear
                                  ? Math.min(
                                      viewMonth.getMonth(),
                                      currentMonth
                                    )
                                  : viewMonth.getMonth();
                              setViewMonth(
                                new Date(clampedYear, nextMonth, 1)
                              );
                              setYearMenuOpen(false);
                            }
                          }
                        }}
                        className="calendar-year-input"
                      />


                      {yearOptions.map((year) => {
                        const isCurrent = year === viewMonth.getFullYear();
                        return (
                          <button
                            key={year}
                            ref={isCurrent ? activeYearBtnRef : null}
                            type="button"
                            role="option"
                            aria-selected={isCurrent}
                                                        onClick={() => {
                              setViewMonth((prev) => {
                                const nextMonth =
                                  year === currentYear
                                    ? Math.min(prev.getMonth(), currentMonth)
                                    : prev.getMonth();
                                return new Date(year, nextMonth, 1);
                              });
                              setYearMenuOpen(false);
                            }}

                            className={`calendar-year-option ${
                              isCurrent ? "is-selected" : ""
                            }`}
                          >
                            {year}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>


                </div>


                                <button
                  type="button"
                  aria-label="Next month"
                  disabled={isAtOrAfterCurrentMonth}
                  onClick={() =>
                    setViewMonth((prev) => {
                      if (
                        prev.getFullYear() > currentYear ||
                        (prev.getFullYear() === currentYear &&
                          prev.getMonth() >= currentMonth)
                      ) {
                        return prev;
                      }
                      return new Date(prev.getFullYear(), prev.getMonth() + 1, 1);
                    })
                  }
                  className="calendar-nav-btn"
                >
                  <ChevronRight size={15} />
                </button>

              </div>

              <div className="calendar-weekdays">
                {WEEKDAY_LABELS.map((day) => (
                  <div key={day} className="calendar-weekday">
                    {day}
                  </div>
                ))}
              </div>

                            <div className="calendar-grid">
                {calendarCells.map(({ date, inCurrentMonth }) => {
                  const isFutureDate = startOfDay(date) > todayDate;
                  const isSelected = isSameDay(date, selectedDate);
                  const isTodayCell = isSameDay(date, todayDate);

                  const cellClasses = [
                    "calendar-day",
                    !inCurrentMonth ? "is-outside" : "",
                    isTodayCell ? "is-today" : "",
                    isSelected ? "is-selected" : "",
                    isFutureDate ? "is-disabled" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return (
                    <button
                      key={date.toISOString()}
                      type="button"
                      disabled={isFutureDate}
                      onClick={() => handleSelectCalendarDate(date)}
                      className={cellClasses}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>

              <div className="calendar-footer">
                <span className="calendar-today-text">
                  Today: {todayButtonLabel}
                </span>

                <div className="calendar-footer-actions">
                  {!isViewingToday && (
                    <button
                      type="button"
                      onClick={handleJumpToToday}
                      className="calendar-today-btn"
                    >
                      <RotateCcw size={11} />
                      Today
                    </button>
                  )}
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      {/* Top 4 Compact Summary Cards in One Row */}
      <div className="top-cards-grid">
        {topCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <div key={card.id} className={`top-card top-card--${card.variant}`}>
              <div className="top-card-icon">
                <IconComponent size={19} strokeWidth={2} />
              </div>

              <div className="top-card-body">
                <div className="top-card-title">{card.title}</div>
                <div className="top-card-meta">
                  <span className="top-card-value">{card.value}</span>
                  <span
                    className={`top-card-badge ${
                      card.positive ? "is-positive" : "is-negative"
                    }`}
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
      <div className="detail-cards-grid">
        {detailCards.map((item) => {
          const IconComponent = item.icon;
          return (
            <div key={item.id} className="detail-card">
              <div className="detail-card-top">
                <div>
                  <div className="detail-card-value">{item.value}</div>
                  <div className="detail-card-title">{item.title}</div>
                </div>

                <div className={`detail-card-icon detail-card-icon--${item.variant}`}>
                  <IconComponent size={19} />
                </div>
              </div>

              <div className="detail-card-bottom">
                <div className="detail-card-comparison">
                  <span
                    className={item.positive ? "text-positive" : "text-negative"}
                  >
                    {item.change}
                  </span>{" "}
                  {item.comparisonText}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="view-all-btn"
                >
                  View All
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lower Analytics Row: Sales & Purchase + Right Column */}
      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="analytics-header">
            <div className="analytics-title-group">
              <div className="analytics-title-icon">
                <ShoppingCart size={15} />
              </div>
              <h2 className="analytics-title">Sales &amp; Purchase</h2>
            </div>

            <div className="range-tabs">
              {RANGE_OPTIONS.map((range) => {
                const active = selectedRange === range;
                return (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setSelectedRange(range)}
                    className={`range-tab ${active ? "is-active" : ""}`}
                  >
                    {range}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="totals-strip">
            <div>
              <div className="totals-label">
                <span className="totals-dot totals-dot--purchase" />
                Total Purchase
              </div>
              <div className="totals-value">{chartData.totalPurchase}</div>
            </div>

            <div>
              <div className="totals-label">
                <span className="totals-dot totals-dot--sales" />
                Total Sales
              </div>
              <div className="totals-value">{chartData.totalSales}</div>
            </div>
          </div>

          <div className="bar-chart-layout">
            <div className="bar-chart-yaxis">
              {yTicks.map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>

            <div className="bar-chart-columns">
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
                    className="bar-chart-col"
                    title={`${bar.label}: Purchase ${bar.purchase}K | Sales ${bar.sales}K`}
                  >
                    <div className="bar-chart-track">
                      <div
                        className="bar-purchase"
                        style={{ height: `${purchasePct}%` }}
                      >
                        <div
                          className="bar-sales"
                          style={{
                            height: `${Math.min(
                              100,
                              (salesPct / purchasePct) * 100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <span className="bar-chart-label">{bar.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="analytics-side-col">
          <div className="analytics-card">
            <div className="side-card-header">
              <Info size={16} className="info-icon" />
              <h2 className="side-card-title">Overall Information</h2>
            </div>

            <div className="overall-info-grid">
              <div className="overall-info-item">
                <UserCheck size={17} className="overall-icon overall-icon--suppliers" />
                <div className="overall-label">Suppliers</div>
                <div className="overall-value">6987</div>
              </div>

              <div className="overall-info-item">
                <Users size={17} className="overall-icon overall-icon--customer" />
                <div className="overall-label">Customer</div>
                <div className="overall-value">4896</div>
              </div>

              <div className="overall-info-item">
                <ShoppingCart size={17} className="overall-icon overall-icon--orders" />
                <div className="overall-label">Orders</div>
                <div className="overall-value">487</div>
              </div>
            </div>
          </div>

          <div className="analytics-card">
            <div className="customers-header">
              <h2 className="side-card-title">Customers Overview</h2>

              <div className="period-select-wrap">
                <select
                  aria-label="Customers Overview Period"
                  value={customerPeriod}
                  onChange={(e) => setCustomerPeriod(e.target.value)}
                  className="period-select"
                >
                  <option value="Today">Today</option>
                  <option value="This Week">This Week</option>
                  <option value="This Month">This Month</option>
                </select>
                <ChevronDown size={13} className="period-select-icon" />
              </div>
            </div>

            <div className="customers-body">
              <svg
                width="132"
                height="132"
                viewBox="0 0 132 132"
                className="customers-gauge"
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

              <div className="customers-stats">
                <div>
                  <div className="customer-stat-value">
                    {customerStats.firstTime}
                  </div>
                  <div className="customer-stat-label customer-stat-label--first">
                    First Time
                  </div>
                  <span className="customer-pill customer-pill--first">
                    {customerStats.firstTimeBadge}
                  </span>
                </div>

                <div>
                  <div className="customer-stat-value">
                    {customerStats.returnCount}
                  </div>
                  <div className="customer-stat-label customer-stat-label--return">
                    Return
                  </div>
                  <span className="customer-pill customer-pill--return">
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
          className="modal-backdrop"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2 id="view-all-modal-title" className="modal-title">
                  {activeModalItem.modalHeading}
                </h2>
                <p className="modal-date">Date: {selectedFullLabel}</p>
              </div>

              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setSelectedItem(null)}
                className="modal-close-icon-btn"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-highlight">
                <div className="modal-highlight-label">
                  {activeModalItem.todayLabel}
                </div>
                <div className="modal-highlight-row">
                  <span className="modal-highlight-value">
                    {activeModalItem.todayValue}
                  </span>
                  <span
                    className={`modal-badge ${
                      activeModalItem.positive ? "is-positive" : "is-negative"
                    }`}
                  >
                    <TrendingUp size={13} />
                    {activeModalItem.change} {activeModalItem.comparisonText}
                  </span>
                </div>
              </div>

              <p className="modal-summary">{activeModalItem.summary}</p>

              <div className="modal-metrics-grid">
                {activeModalItem.metrics.map((metric) => (
                  <div key={metric.label} className="modal-metric-box">
                    <div className="modal-metric-label">{metric.label}</div>
                    <div className="modal-metric-value">{metric.value}</div>
                  </div>
                ))}
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="modal-close-btn"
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