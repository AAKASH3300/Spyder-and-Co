"use client";

import { useState } from "react";
import { Plus, Trash2, Upload, X, Check } from "lucide-react";
import { DIVISIONS, type DivisionKey } from "@/lib/constants";
import type { ProjectDTO } from "@/components/ProjectsShowcase";

export function ProjectsManager({
  initialProjects,
}: {
  initialProjects: ProjectDTO[];
}) {
  const [projects, setProjects] = useState<ProjectDTO[]>(initialProjects);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [location, setLocation] = useState("");
  const [division, setDivision] = useState("CRUSHER");
  const [duration, setDuration] = useState("");
  const [metricLabel, setMetricLabel] = useState("Volume Supplied");
  const [metricValue, setMetricValue] = useState("");
  const [summary, setSummary] = useState("");
  const [scopeText, setScopeText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        setImageUrl(data.url);
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const scope = scopeText
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      const res = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          client,
          location,
          division,
          duration,
          metricLabel,
          metricValue,
          summary,
          scope,
          imageUrl: imageUrl || null,
        }),
      });
      if (res.ok) {
        const { project } = await res.json();
        setProjects((prev) => [project, ...prev]);
        setOpen(false);
        setTitle("");
        setClient("");
        setLocation("");
        setSummary("");
        setScopeText("");
        setImageUrl("");
        setNotice(`Published project: ${project.title}`);
        setTimeout(() => setNotice(null), 3000);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(project: ProjectDTO) {
    if (!confirm(`Delete project "${project.title}"?`)) return;
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
    }
  }

  const inputClass =
    "w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:border-slate-900";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-950">
            Project Case Studies
          </h1>
          <p className="text-sm text-slate-600">
            Publish completed site works, aggregate contracts, and uploaded site photos to /projects.
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-2.5 text-sm cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          Add Project Study
        </button>
      </div>

      {notice && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 flex items-center gap-2">
          <Check className="w-4 h-4" />
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => {
          const div = DIVISIONS[p.division as DivisionKey];
          return (
            <div
              key={p.id}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase text-amber-700 font-semibold">
                    {div?.shortLabel || p.division} • {p.location}
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-950 mt-0.5">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {p.client} • {p.duration}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(p)}
                  className="p-2 rounded-lg border border-slate-200 hover:border-rose-300 text-slate-500 hover:text-rose-600 cursor-pointer"
                  title="Delete project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600 line-clamp-2">{p.summary}</p>
              <p className="text-xs font-semibold text-slate-900">
                {p.metricLabel}: {p.metricValue}
              </p>
            </div>
          );
        })}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-2xl my-8">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg font-bold text-slate-950">
                Add Project Case Study
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Project Title *
                  </label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Client Name *
                  </label>
                  <input
                    required
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Location *
                  </label>
                  <input
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Division
                  </label>
                  <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                    className={inputClass}
                  >
                    <option value="TRANSPORT">Heavy Tippers</option>
                    <option value="EXCAVATOR">Excavators</option>
                    <option value="CRUSHER">Crusher Materials</option>
                    <option value="BLOCKS">Solid Blocks</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Duration
                  </label>
                  <input
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g. 30 Days"
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Metric Label
                    </label>
                    <input
                      value={metricLabel}
                      onChange={(e) => setMetricLabel(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Metric Value
                    </label>
                    <input
                      value={metricValue}
                      onChange={(e) => setMetricValue(e.target.value)}
                      placeholder="3,200 Tonnes"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Site Photo Upload or URL
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="/uploads/... or leave blank for schematic"
                    className="flex-1 min-w-[200px] rounded-lg bg-white border border-slate-300 px-3.5 py-2 text-sm text-slate-900"
                  />
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    {uploading ? "Uploading..." : "Upload Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Summary *
                </label>
                <textarea
                  required
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Deliverables (one per line)
                </label>
                <textarea
                  rows={3}
                  value={scopeText}
                  onChange={(e) => setScopeText(e.target.value)}
                  placeholder="6 Tata Prima tippers deployed&#10;Calibrated weighbridge delivery"
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-2 text-sm cursor-pointer disabled:opacity-60"
                >
                  {saving ? "Publishing..." : "Publish Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
