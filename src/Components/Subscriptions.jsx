import { useState, useRef, useEffect } from "react";
import {
  Plus,
  Sparkles,
  CheckCircle2,
  Trash2,
  Pencil,
  X,
  Bold,
  Italic,
  List,
  ListOrdered,
  CreditCard
} from "lucide-react";

const STORAGE_KEY = "smartshop_subscription_plans";
const INITIAL_FORM = {
  name: "",
  price: "",
  billingCycle: "Monthly",
  tagline: "",
  tier: "normal",
  featuresHtml: "<ul><li>Up to 5 Shops</li><li>Basic Inventory Tracking</li></ul>"
};

export default function Subscriptions() {
  const [plans, setPlans] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const editorRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
    } catch {
      // Ignore storage quota errors
    }
  }, [plans]);

  useEffect(() => {
    if (isModalOpen && editorRef.current) {
      editorRef.current.innerHTML = formData.featuresHtml;
    }
  }, [isModalOpen]);

  const openAddModal = () => {
    setEditingId(null);
    setFormData(INITIAL_FORM);
    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setError("");
  };

  const openEditModal = (plan) => {
    setEditingId(plan.id);
    setFormData({
      name: plan.name,
      price: plan.price,
      billingCycle: plan.billingCycle,
      tagline: plan.tagline || "",
      tier: plan.tier,
      featuresHtml: plan.featuresHtml
    });
    setError("");
    setIsModalOpen(true);
  };

  const applyFormat = (command) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    document.execCommand(command, false, null);
    setFormData((prev) => ({
      ...prev,
      featuresHtml: editorRef.current.innerHTML
    }));
  };

  const handleSavePlan = (e) => {
    e.preventDefault();
    const htmlContent = editorRef.current ? editorRef.current.innerHTML.trim() : "";
    const plainText = editorRef.current ? editorRef.current.innerText.trim() : "";

    if (!formData.name.trim()) {
      setError("Please enter a subscription plan name.");
      return;
    }
    if (formData.price === "" || Number(formData.price) < 0) {
      setError("Please enter a valid price.");
      return;
    }
    if (!plainText) {
      setError("Please add at least one feature in the editor.");
      return;
    }

    const payload = {
      id: editingId || Date.now().toString(),
      name: formData.name.trim(),
      price: Number(formData.price),
      billingCycle: formData.billingCycle,
      tagline: formData.tagline.trim(),
      tier: formData.tier,
      featuresHtml: htmlContent
    };

    if (editingId) {
      setPlans((prev) => prev.map((p) => (p.id === editingId ? payload : p)));
    } else {
      setPlans((prev) => [...prev, payload]);
    }

    closeModal();
  };

  const handleDeletePlan = (id) => {
    setPlans((prev) => prev.filter((plan) => plan.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Subscription Plans
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, customize, and manage subscription tiers for SmartShop merchants.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Plus className="h-4 w-4" />
          Add Subscription
        </button>
      </div>

      {plans.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <CreditCard className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-800">
            No subscription plans added yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Click &ldquo;Add Subscription&rdquo; to create your first Normal or Recommended pricing card.
          </p>
          <button
            type="button"
            onClick={openAddModal}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            <Plus className="h-4 w-4" />
            Create First Plan
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => {
            const isRecommended = plan.tier === "recommended";

            return (
              <div
                key={plan.id}
                className={`group relative flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl ${
                  isRecommended
                    ? "border-orange-300 bg-gradient-to-b from-orange-50 to-orange-100/70"
                    : "border-blue-200 bg-gradient-to-b from-blue-50 to-blue-100/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                        isRecommended
                          ? "bg-orange-500 text-white shadow-sm"
                          : "bg-blue-600 text-white shadow-sm"
                      }`}
                    >
                      {isRecommended && <Sparkles className="h-3.5 w-3.5" />}
                      {isRecommended ? "Recommended" : "Normal"}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(plan)}
                        title="Edit Plan"
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white/80 hover:text-slate-800"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePlan(plan.id)}
                        title="Delete Plan"
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <h2 className="mt-4 text-xl font-bold text-slate-800">
                    {plan.name}
                  </h2>
                  {plan.tagline && (
                    <p className="mt-1 text-sm text-slate-600">{plan.tagline}</p>
                  )}

                  <div className="mt-5 flex items-baseline gap-1 border-b border-slate-200/80 pb-5">
                    <span className="text-3xl font-extrabold text-slate-900">
                      ₹{plan.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      / {plan.billingCycle}
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <CheckCircle2
                        className={`h-4 w-4 ${
                          isRecommended ? "text-orange-600" : "text-blue-600"
                        }`}
                      />
                      Included Features
                    </p>
                    <div
                      className="prose prose-sm max-w-none text-slate-700 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1"
                      dangerouslySetInnerHTML={{ __html: plan.featuresHtml }}
                    />
                  </div>
                </div>

                <div className="mt-6 pt-4">
                  <button
                    type="button"
                    onClick={() => openEditModal(plan)}
                    className={`w-full rounded-xl py-2.5 text-sm font-semibold text-white shadow-sm transition ${
                      isRecommended
                        ? "bg-orange-500 hover:bg-orange-600"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    Manage {plan.name}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-800">
                {editingId ? "Edit Subscription Plan" : "Add New Subscription Plan"}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSavePlan} className="mt-5 space-y-4">
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Plan Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Starter, Pro Business, Enterprise"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    placeholder="999"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Billing Cycle
                  </label>
                  <select
                    value={formData.billingCycle}
                    onChange={(e) =>
                      setFormData({ ...formData, billingCycle: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Card Type (Theme) *
                </label>
                <select
                  value={formData.tier}
                  onChange={(e) =>
                    setFormData({ ...formData, tier: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="normal">Normal (Blue Card)</option>
                  <option value="recommended">Recommended (Orange Card)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Short Tagline
                </label>
                <input
                  type="text"
                  placeholder="Best for growing retail shops"
                  value={formData.tagline}
                  onChange={(e) =>
                    setFormData({ ...formData, tagline: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Plan Features (Rich Text Editor) *
                </label>
                <div className="mt-1 overflow-hidden rounded-lg border border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                  <div className="flex items-center gap-1 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
                    <button
                      type="button"
                      onClick={() => applyFormat("bold")}
                      title="Bold"
                      className="rounded p-1.5 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
                    >
                      <Bold className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat("italic")}
                      title="Italic"
                      className="rounded p-1.5 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
                    >
                      <Italic className="h-4 w-4" />
                    </button>
                    <div className="mx-1 h-4 w-px bg-slate-300" />
                    <button
                      type="button"
                      onClick={() => applyFormat("insertUnorderedList")}
                      title="Bullet List"
                      className="rounded p-1.5 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
                    >
                      <List className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat("insertOrderedList")}
                      title="Numbered List"
                      className="rounded p-1.5 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
                    >
                      <ListOrdered className="h-4 w-4" />
                    </button>
                  </div>

                  <div
                    ref={editorRef}
                    contentEditable
                    onInput={() =>
                      setFormData((prev) => ({
                        ...prev,
                        featuresHtml: editorRef.current?.innerHTML || ""
                      }))
                    }
                    className="min-h-[120px] bg-white p-3 text-sm text-slate-800 outline-none [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
                >
                  {editingId ? "Update Plan" : "Save Plan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}