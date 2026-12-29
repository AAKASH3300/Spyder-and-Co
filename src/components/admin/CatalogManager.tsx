"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Check,
  Star,
  Upload,
} from "lucide-react";
import {
  DIVISIONS,
  DIVISION_ORDER,
  AVAILABILITY_META,
  formatINR,
  parseSpecs,
  type DivisionKey,
  type AvailabilityStatus,
} from "@/lib/constants";

export type PublicCatalogItem = Omit<CatalogItemDTO, "price">;

export interface CatalogItemDTO {
  id: string;
  slug: string;
  name: string;
  division: string;
  subCategory: string;
  price: number;
  unit: string;
  minOrder: string | null;
  availability: string;
  featured: boolean;
  shortDesc: string;
  specs: string;
  imageUrl: string | null;
  sortOrder: number;
}

interface FormState {
  id?: string;
  name: string;
  division: DivisionKey;
  subCategory: string;
  price: string;
  unit: string;
  minOrder: string;
  availability: AvailabilityStatus;
  featured: boolean;
  shortDesc: string;
  imageUrl: string;
  sortOrder: string;
  specEntries: { key: string; value: string }[];
}

const EMPTY_FORM: FormState = {
  name: "",
  division: "CRUSHER",
  subCategory: "Crusher Sand",
  price: "",
  unit: "per unit",
  minOrder: "1 Unit",
  availability: "AVAILABLE",
  featured: false,
  shortDesc: "",
  imageUrl: "",
  sortOrder: "20",
  specEntries: [{ key: "Grade", value: "" }],
};

export function CatalogManager({
  initialItems,
}: {
  initialItems: CatalogItemDTO[];
}) {
  const [items, setItems] = useState<CatalogItemDTO[]>(initialItems);
  const [filterDivision, setFilterDivision] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadedLibrary, setUploadedLibrary] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered = items.filter((item) => {
    const matchesDivision =
      filterDivision === "ALL" || item.division === filterDivision;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.subCategory.toLowerCase().includes(q);
    return matchesDivision && matchesSearch;
  });

  function notify(msg: string) {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  }

  async function loadMediaLibrary() {
    try {
      const res = await fetch("/api/admin/upload");
      if (res.ok) {
        const data = await res.json();
        setUploadedLibrary(data.images ?? []);
      }
    } catch {
      // Ignore network errors
    }
  }

  function openCreate() {
    setForm(EMPTY_FORM);
    setModalOpen(true);
    loadMediaLibrary();
  }

  function openEdit(item: CatalogItemDTO) {
    loadMediaLibrary();
    const parsedSpecs = parseSpecs(item.specs);
    const entries = Object.entries(parsedSpecs).map(([key, value]) => ({
      key,
      value,
    }));
    setForm({
      id: item.id,
      name: item.name,
      division: (item.division as DivisionKey) || "CRUSHER",
      subCategory: item.subCategory,
      price: String(item.price),
      unit: item.unit,
      minOrder: item.minOrder || "",
      availability: (item.availability as AvailabilityStatus) || "AVAILABLE",
      featured: item.featured,
      shortDesc: item.shortDesc,
      imageUrl: item.imageUrl || "",
      sortOrder: String(item.sortOrder),
      specEntries: entries.length > 0 ? entries : [{ key: "", value: "" }],
    });
    setModalOpen(true);
  }

  async function handleQuickPriceUpdate(id: string, newPrice: number) {
    if (!Number.isFinite(newPrice) || newPrice < 0) return;
    const res = await fetch(`/api/admin/catalog/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: newPrice }),
    });
    if (res.ok) {
      const { item } = await res.json();
      setItems((prev) => prev.map((x) => (x.id === id ? item : x)));
      notify(`Updated price for ${item.name}`);
    }
  }

  async function handleQuickAvailability(
    id: string,
    availability: AvailabilityStatus
  ) {
    const res = await fetch(`/api/admin/catalog/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ availability }),
    });
    if (res.ok) {
      const { item } = await res.json();
      setItems((prev) => prev.map((x) => (x.id === id ? item : x)));
      notify(`Updated status for ${item.name}`);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const specsObj: Record<string, string> = {};
    for (const pair of form.specEntries) {
      const k = pair.key.trim();
      const v = pair.value.trim();
      if (k && v) specsObj[k] = v;
    }

    const payload = {
      name: form.name,
      division: form.division,
      subCategory: form.subCategory,
      price: Number(form.price),
      unit: form.unit,
      minOrder: form.minOrder || null,
      availability: form.availability,
      featured: form.featured,
      shortDesc: form.shortDesc,
      imageUrl: form.imageUrl || null,
      sortOrder: Number(form.sortOrder) || 99,
      specs: specsObj,
    };

    try {
      const isEdit = Boolean(form.id);
      const res = await fetch(
        isEdit ? `/api/admin/catalog/${form.id}` : "/api/admin/catalog",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (res.ok) {
        const { item } = await res.json();
        if (isEdit) {
          setItems((prev) => prev.map((x) => (x.id === item.id ? item : x)));
          notify(`Saved changes to ${item.name}`);
        } else {
          setItems((prev) => [...prev, item]);
          notify(`Added ${item.name} to catalog`);
        }
        setModalOpen(false);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: CatalogItemDTO) {
    if (!confirm(`Delete "${item.name}" from the live catalog?`)) return;
    const res = await fetch(`/api/admin/catalog/${item.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== item.id));
      notify(`Deleted ${item.name}`);
    }
  }

  const inputClass =
    "w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-950">
            Products, Materials &amp; Fleet Pricing
          </h1>
          <p className="text-sm text-slate-600">
            Rates are private and prefill new quotations. Other details appear on the website.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-2.5 text-sm transition-colors cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          Add New Item
        </button>
      </div>

      {feedback && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 flex items-center gap-2">
          <Check className="w-4 h-4" />
          {feedback}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setFilterDivision("ALL")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
              filterDivision === "ALL"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white border-slate-200 text-slate-600 hover:text-slate-950"
            }`}
          >
            All ({items.length})
          </button>
          {DIVISION_ORDER.map((key) => (
            <button
              key={key}
              onClick={() => setFilterDivision(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                filterDivision === key
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-950"
              }`}
            >
              {DIVISIONS[key].shortLabel}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products or fleet..."
            className="w-full rounded-lg bg-white border border-slate-300 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
          />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 bg-slate-50">
                <th className="py-3.5 px-4">Item / Fleet</th>
                <th className="py-3.5 px-4">Division</th>
                <th className="py-3.5 px-4">Rate (₹)</th>
                <th className="py-3.5 px-4">Unit</th>
                <th className="py-3.5 px-4">Availability</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((item) => {
                const div = DIVISIONS[item.division as DivisionKey];
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-950">
                          {item.name}
                        </span>
                        {item.featured && (
                          <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-600 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{item.subCategory}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded border ${
                          div?.badgeClass || "border-slate-200 text-slate-700"
                        }`}
                      >
                        {div?.shortLabel || item.division}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <QuickPriceInput
                        initialPrice={item.price}
                        onSave={(val) => handleQuickPriceUpdate(item.id, val)}
                      />
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">
                      {item.unit}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={item.availability}
                        onChange={(e) =>
                          handleQuickAvailability(
                            item.id,
                            e.target.value as AvailabilityStatus
                          )
                        }
                        className="rounded-lg bg-white border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-slate-900"
                      >
                        {Object.entries(AVAILABILITY_META).map(([k, meta]) => (
                          <option key={k} value={k}>
                            {meta.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => openEdit(item)}
                          className="p-2 rounded-lg border border-slate-200 hover:border-slate-900 text-slate-600 hover:text-slate-950 transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(item)}
                          className="p-2 rounded-lg border border-slate-200 hover:border-rose-300 text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-2xl my-8">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg font-bold text-slate-950">
                {form.id ? "Edit Catalog Item" : "Add New Catalog Item"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                    placeholder="e.g. M-Sand (Manufactured Sand)"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Division *
                  </label>
                  <select
                    value={form.division}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        division: e.target.value as DivisionKey,
                      })
                    }
                    className={inputClass}
                  >
                    {DIVISION_ORDER.map((key) => (
                      <option key={key} value={key}>
                        {DIVISIONS[key].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Sub-category
                  </label>
                  <input
                    value={form.subCategory}
                    onChange={(e) =>
                      setForm({ ...form, subCategory: e.target.value })
                    }
                    className={inputClass}
                    placeholder="e.g. Crusher Sand"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Price (₹) *
                    </label>
                    <input
                      required
                      type="number"
                      min="0"
                      step="1"
                      value={form.price}
                      onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Unit *
                    </label>
                    <input
                      required
                      value={form.unit}
                      onChange={(e) =>
                        setForm({ ...form, unit: e.target.value })
                      }
                      placeholder="per unit"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Minimum Order
                  </label>
                  <input
                    value={form.minOrder}
                    onChange={(e) =>
                      setForm({ ...form, minOrder: e.target.value })
                    }
                    placeholder="e.g. 1 Unit (100 CFT)"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Availability
                  </label>
                  <select
                    value={form.availability}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        availability: e.target.value as AvailabilityStatus,
                      })
                    }
                    className={inputClass}
                  >
                    {Object.entries(AVAILABILITY_META).map(([k, meta]) => (
                      <option key={k} value={k}>
                        {meta.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Photo Upload or Image URL (Optional — uses division schematic if empty)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={form.imageUrl}
                    onChange={(e) =>
                      setForm({ ...form, imageUrl: e.target.value })
                    }
                    placeholder="/images/tipper-fleet.svg or /uploads/..."
                    className="flex-1 min-w-[200px] rounded-lg bg-white border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900"
                  />
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    {uploading ? "Uploading..." : "Upload Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setUploading(true);
                        try {
                          const fd = new FormData();
                          fd.append("file", file);
                          const res = await fetch("/api/admin/upload", {
                            method: "POST",
                            body: fd,
                          });
                          const data = await res.json();
                          if (res.ok && data.url) {
                            setForm((prev) => ({ ...prev, imageUrl: data.url }));
                            setUploadedLibrary((prev) => [data.url, ...prev]);
                          }
                        } finally {
                          setUploading(false);
                        }
                      }}
                    />
                  </label>
                </div>
                {uploadedLibrary.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {uploadedLibrary.slice(0, 6).map((url) => (
                      <button
                        key={url}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, imageUrl: url }))}
                        className={`text-[10px] px-2 py-1 rounded border cursor-pointer truncate max-w-[160px] ${
                          form.imageUrl === url
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-600"
                        }`}
                      >
                        {url.replace("/uploads/", "")}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.shortDesc}
                  onChange={(e) =>
                    setForm({ ...form, shortDesc: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-slate-700">
                    Technical Specifications
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        specEntries: [
                          ...form.specEntries,
                          { key: "", value: "" },
                        ],
                      })
                    }
                    className="text-xs font-semibold text-slate-900 hover:underline cursor-pointer"
                  >
                    + Add Spec
                  </button>
                </div>
                <div className="space-y-2">
                  {form.specEntries.map((pair, idx) => (
                    <div key={idx} className="grid grid-cols-2 gap-2">
                      <input
                        value={pair.key}
                        onChange={(e) => {
                          const next = [...form.specEntries];
                          next[idx] = { ...pair, key: e.target.value };
                          setForm({ ...form, specEntries: next });
                        }}
                        placeholder="Spec label (e.g. Payload)"
                        className="rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                      />
                      <input
                        value={pair.value}
                        onChange={(e) => {
                          const next = [...form.specEntries];
                          next[idx] = { ...pair, value: e.target.value };
                          setForm({ ...form, specEntries: next });
                        }}
                        placeholder="Value (e.g. 28 Tonnes)"
                        className="rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                    className="rounded accent-slate-900"
                  />
                  Feature on Home Rate Schedule
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-2 text-sm cursor-pointer disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save Item"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function QuickPriceInput({
  initialPrice,
  onSave,
}: {
  initialPrice: number;
  onSave: (val: number) => void;
}) {
  const [val, setVal] = useState(String(initialPrice));
  const [dirty, setDirty] = useState(false);

  return (
    <div className="flex items-center gap-1.5">
      <input
        type="number"
        value={val}
        onChange={(e) => {
          setVal(e.target.value);
          setDirty(Number(e.target.value) !== initialPrice);
        }}
        className="w-24 rounded-lg bg-white border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-950 tabular-nums focus:outline-none focus:border-slate-900"
      />
      {dirty ? (
        <button
          onClick={() => {
            onSave(Number(val));
            setDirty(false);
          }}
          className="p-1 rounded bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
          title="Save price"
        >
          <Check className="w-3.5 h-3.5" />
        </button>
      ) : (
        <span className="text-[11px] text-slate-500 hidden xl:inline tabular-nums">
          {formatINR(initialPrice)}
        </span>
      )}
    </div>
  );
}
