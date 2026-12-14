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
  CreditCard,
  AlertTriangle
} from "lucide-react";

const STORAGE_KEY = "smartshop_subscription_plans";
const INITIAL_FORM = {
  name: "",
  price: "",
  billingCycle: "Monthly",
  tagline: "",
  tier: "normal",
  isActive: true,
  featuresHtml: "<ul><li>Up to 5 Shops</li><li>Basic Inventory Tracking</li></ul>"
};

const getFeatureCount = (html) => {
  if (!html) return 0;
  const matches = html.match(/<li\b[^>]*>/gi);
  return matches ? matches.length : 0;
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
  const [selectedPlanForFeatures, setSelectedPlanForFeatures] = useState(null);
  const [planToDelete, setPlanToDelete] = useState(null);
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
      isActive: plan.isActive !== false,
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
      isActive: formData.isActive,
      featuresHtml: htmlContent
    };

    if (editingId) {
      setPlans((prev) => prev.map((p) => (p.id === editingId ? payload : p)));
    } else {
      setPlans((prev) => [...prev, payload]);
    }

    closeModal();
  };

  const requestDeletePlan = (plan) => {
    if (plan.isActive !== false) return;
    setPlanToDelete(plan);
  };

const confirmDeletePlan = () => {
  if (!planToDelete) return;
  setPlans((prev) => prev.filter((plan) => plan.id !== planToDelete.id));
  if (selectedPlanForFeatures?.id === planToDelete.id) {
    setSelectedPlanForFeatures(null);
  }
  setPlanToDelete(null);
};

  const handleToggleStatus = (id) => {
    setPlans((prev) =>
      prev.map((plan) =>
        plan.id === id
          ? { ...plan, isActive: plan.isActive === false ? true : false }
          : plan
      )
    );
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
        <div className="grid auto-rows-fr grid-cols-1 gap-x-4 gap-y-8 pt-8 pb-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[repeat(4,365px)] xl:justify-between xl:px-6 2xl:px-10">
          {plans.map((plan) => {
            const isRecommended = plan.tier === "recommended";
            const isActive = plan.isActive !== false;
            const totalFeatures = getFeatureCount(plan.featuresHtml);
            const hasMoreFeatures = totalFeatures > 4;

            return (
              <div
                key={plan.id}
                className={`group relative flex h-full w-full max-w-[365px] flex-col justify-between overflow-hidden rounded-xl border bg-white p-3.5 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1 hover:scale-[1.02] hover:border-orange-400 hover:shadow-xl hover:shadow-[#102b49]/15 ${
                  !isActive ? "opacity-75" : ""
                } ${
                  isRecommended
                    ? "border-orange-300 shadow-sm ring-1 ring-orange-200/80"
                    : "border-slate-200/90 shadow-sm"
                }`}
              >
                {/* Top accent bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 ${
                    !isActive
                      ? "bg-slate-300"
                      : isRecommended
                      ? "bg-gradient-to-r from-orange-500 to-amber-400"
                      : "bg-[#102b49]/80"
                  }`}
                />

                <div className="flex flex-1 flex-col">
                  {/* Tier Badge & Edit/Delete Actions */}
                  <div
                    className={`flex items-center gap-1.5 ${
                      isRecommended ? "justify-between" : "justify-end"
                    }`}
                  >
                    {isRecommended && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-orange-700">
                        <Sparkles size={10} />
                        Recommended
                      </span>
                    )}

                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(plan)}
                        title="Edit Plan"
                        className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={isActive}
                        onClick={() => requestDeletePlan(plan)}
                        title={
                          isActive
                            ? "Deactivate this plan before deleting"
                            : "Delete Plan"
                        }
                        className={`rounded-md p-1 transition ${
                          isActive
                            ? "cursor-not-allowed text-slate-300"
                            : "bg-red-50/70 text-red-500 hover:bg-red-100 hover:text-red-700"
                        }`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Plan Name & Price Row */}
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <h3 className="truncate text-base font-bold tracking-tight text-slate-900">
                      {plan.name}
                    </h3>
                    <div className="shrink-0">
                      <span className="text-lg font-extrabold tracking-tight text-[#102b49]">
                        ₹{plan.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[10px] font-medium text-slate-400">
                        /{plan.billingCycle.toLowerCase()}
                      </span>
                    </div>
                  </div>

                  {/* Short Tagline */}
                  {plan.tagline && (
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {plan.tagline}
                    </p>
                  )}

                  {/* Rich-Text Features (Max 4 visible + Read More) */}
                  <div className="mt-2.5 flex flex-1 flex-col justify-between border-t border-slate-100 pt-2">
                    <div>
                      <p className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        <CheckCircle2
                          className={`h-3 w-3 ${
                            isRecommended ? "text-orange-500" : "text-[#102b49]"
                          }`}
                        />
                        Features
                      </p>
                      <div
                        className="text-[13px]! leading-snug! text-slate-700 [&_li]:text-[13px]! [&_li]:leading-snug! [&_li:nth-child(n+5)]:hidden [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-4 [&_p]:text-[13px]! [&_span]:text-[13px]! [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-4"
                        dangerouslySetInnerHTML={{ __html: plan.featuresHtml }}
                      />
                    </div>

                    {hasMoreFeatures ? (
                      <button
                        type="button"
                        onClick={() => setSelectedPlanForFeatures(plan)}
                        className={`mt-2 inline-flex w-fit items-center text-xs font-semibold transition hover:underline ${
                          isRecommended
                            ? "text-orange-600 hover:text-orange-700"
                            : "text-[#102b49] hover:text-blue-700"
                        }`}
                      >
                        Read more (+{totalFeatures - 4} more)
                      </button>
                    ) : (
                      <span
                        className="mt-2 inline-block text-xs leading-normal opacity-0 select-none"
                        aria-hidden="true"
                      >
                        &nbsp;
                      </span>
                    )}
                  </div>
                </div>

                {/* Active Status Toggle Footer */}
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive ? "bg-emerald-500" : "bg-slate-300"
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold ${
                        isActive ? "text-slate-700" : "text-slate-400"
                      }`}
                    >
                      {isActive ? "Active" : "Inactive"}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {isActive ? "• Live" : "• Hidden"}
                    </span>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={isActive}
                    aria-label={`Toggle ${plan.name} active status`}
                    onClick={() => handleToggleStatus(plan.id)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                      isActive
                        ? isRecommended
                          ? "bg-orange-500 focus:ring-orange-400"
                          : "bg-emerald-500 focus:ring-emerald-400"
                        : "bg-slate-200 focus:ring-slate-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform duration-200 ${
                        isActive ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full Features Popout Modal */}
      {selectedPlanForFeatures && (
        <div
          onClick={() => setSelectedPlanForFeatures(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${
                    selectedPlanForFeatures.tier === "recommended"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {selectedPlanForFeatures.tier === "recommended" && (
                    <Sparkles size={11} />
                  )}
                  {selectedPlanForFeatures.tier === "recommended"
                    ? "Recommended"
                    : "Normal"}
                </span>

                <div className="mt-2 flex items-baseline gap-2">
                  <h2 className="text-lg font-bold text-slate-900">
                    {selectedPlanForFeatures.name}
                  </h2>
                  <span className="text-base font-extrabold text-[#102b49]">
                    ₹{selectedPlanForFeatures.price.toLocaleString("en-IN")}
                    <span className="text-xs font-medium text-slate-400">
                      /{selectedPlanForFeatures.billingCycle.toLowerCase()}
                    </span>
                  </span>
                </div>

                {selectedPlanForFeatures.tagline && (
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedPlanForFeatures.tagline}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedPlanForFeatures(null)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${
                    selectedPlanForFeatures.tier === "recommended"
                      ? "text-orange-500"
                      : "text-[#102b49]"
                  }`}
                />
                All Features ({getFeatureCount(selectedPlanForFeatures.featuresHtml)})
              </p>

              <div
                className="text-sm leading-relaxed text-slate-700 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5"
                dangerouslySetInnerHTML={{
                  __html: selectedPlanForFeatures.featuresHtml
                }}
              />
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  const planToEdit = selectedPlanForFeatures;
                  setSelectedPlanForFeatures(null);
                  openEditModal(planToEdit);
                }}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Edit Plan
              </button>
              <button
                type="button"
                onClick={() => setSelectedPlanForFeatures(null)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold text-white transition ${
                  selectedPlanForFeatures.tier === "recommended"
                    ? "bg-orange-500 hover:bg-orange-600"
                    : "bg-[#102b49] hover:bg-[#173a61]"
                }`}
              >
                Close
              </button>
            </div>
          </div>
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

      {planToDelete && (
  <div
    onClick={() => setPlanToDelete(null)}
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Delete &ldquo;{planToDelete.name}&rdquo; Plan?
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            This will permanently remove the{" "}
            <span className="font-semibold text-slate-700">
              ₹{Number(planToDelete.price || 0).toLocaleString("en-IN")}/
              {(planToDelete.billingCycle || "monthly").toLowerCase()}
            </span>{" "}
            tier. Any existing merchants on this plan will need to be migrated.
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => setPlanToDelete(null)}
          className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={confirmDeletePlan}
          className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700"
        >
          Delete Plan
        </button>
      </div>
    </div>
  </div>
   )}
    </div>
  );
}