"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useReactToPrint } from "react-to-print";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Printer,
  Star,
  Eye,
  EyeOff,
  Upload,
  Link2,
  X,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { adminRequest } from "@/lib/adminApi";

const DEFAULT_INSTRUCTOR_NAME = "Mehedi Alam Ruhan";

const EMPTY_FORM = {
  studentName: "",
  courseOrScoreTag: "",
  rating: 5,
  comment: "",
  avatarUrl: "",
  isPublished: true,
};

function getInitials(name) {
  const parts = String(name || "ST")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function TestimonialsManager({ initialTestimonials = [] }) {
  const router = useRouter();
  const printRef = useRef(null);
  const avatarInputRef = useRef(null);

  const [items, setItems] = useState(initialTestimonials);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [avatarMode, setAvatarMode] = useState("url"); // "url" | "upload"
  const [avatarFile, setAvatarFile] = useState(null);
  const [clearAvatar, setClearAvatar] = useState(false);
  const [saving, setSaving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [togglingId, setTogglingId] = useState(null);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${siteConfig.academyName.replace(/\s+/g, "-")}-Student-Reviews`,
  });

  const avatarPreviewUrl = useMemo(() => {
    if (avatarFile) return URL.createObjectURL(avatarFile);
    return clearAvatar ? "" : form.avatarUrl;
  }, [avatarFile, clearAvatar, form.avatarUrl]);

  useEffect(() => {
    if (!avatarFile || !avatarPreviewUrl) return undefined;
    return () => URL.revokeObjectURL(avatarPreviewUrl);
  }, [avatarFile, avatarPreviewUrl]);

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setAvatarMode("url");
    setAvatarFile(null);
    setClearAvatar(false);
    if (avatarInputRef.current) {
      avatarInputRef.current.value = "";
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setFeedback({ type: "", message: "" });

    try {
      let requestBody;
      let isFormData = false;

      if (avatarMode === "upload" && avatarFile) {
        const formData = new FormData();
        formData.append("studentName", form.studentName.trim());
        formData.append("courseOrScoreTag", form.courseOrScoreTag.trim());
        formData.append("rating", String(form.rating));
        formData.append("comment", form.comment.trim());
        formData.append("isPublished", String(form.isPublished));
        formData.append("avatar", avatarFile);
        requestBody = formData;
        isFormData = true;
      } else {
        requestBody = {
          studentName: form.studentName.trim(),
          courseOrScoreTag: form.courseOrScoreTag.trim(),
          rating: Number(form.rating) || 5,
          comment: form.comment.trim(),
          avatarUrl: clearAvatar ? "" : form.avatarUrl.trim(),
          clearAvatar,
          isPublished: Boolean(form.isPublished),
        };
      }

      if (editingId) {
        const res = await adminRequest(`/admin/testimonials/${editingId}`, {
          method: "PUT",
          body: requestBody,
          isFormData,
        });
        setItems((prev) =>
          prev.map((item) => (item._id === editingId ? res.data : item))
        );
        setFeedback({ type: "success", message: "Student review updated." });
      } else {
        const res = await adminRequest("/admin/testimonials", {
          method: "POST",
          body: requestBody,
          isFormData,
        });
        setItems((prev) => [...prev, res.data]);
        setFeedback({
          type: "success",
          message: "Student review added to the homepage Reviews section.",
        });
      }

      resetForm();
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not save review.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleVisibility(item) {
    setTogglingId(item._id);
    setFeedback({ type: "", message: "" });
    try {
      const res = await adminRequest(`/admin/testimonials/${item._id}`, {
        method: "PUT",
        body: { isPublished: !item.isPublished },
      });
      setItems((prev) =>
        prev.map((entry) => (entry._id === item._id ? res.data : entry))
      );
      setFeedback({
        type: "success",
        message: res.data.isPublished
          ? "Review is now visible on the homepage."
          : "Review hidden from the homepage.",
      });
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not toggle visibility.",
      });
    } finally {
      setTogglingId(null);
    }
  }

  async function handleMove(index, direction) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    const nextItems = [...items];
    const [moved] = nextItems.splice(index, 1);
    nextItems.splice(targetIndex, 0, moved);

    setItems(nextItems);
    setReordering(true);
    setFeedback({ type: "", message: "" });

    try {
      const res = await adminRequest("/admin/testimonials/reorder", {
        method: "PATCH",
        body: { orderedIds: nextItems.map((i) => i._id) },
      });
      if (Array.isArray(res?.data)) {
        setItems(res.data);
      }
      setFeedback({ type: "success", message: "Review order updated." });
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not reorder reviews.",
      });
    } finally {
      setReordering(false);
    }
  }

  async function handleDelete(id) {
    setFeedback({ type: "", message: "" });
    try {
      await adminRequest(`/admin/testimonials/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) resetForm();
      setFeedback({ type: "success", message: "Student review deleted." });
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not delete review.",
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center no-print">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Student Reviews Manager
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Add, edit, rate (1–5 stars), toggle visibility, attach avatars, and
            reorder reviews shown in the homepage Reviews section.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          disabled={items.length === 0}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-brand-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover disabled:opacity-50 sm:self-auto"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Print Student Reviews</span>
        </button>
      </div>

      {feedback.message && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm no-print ${
            feedback.type === "success"
              ? "border-brand-navy/25 bg-bg-light text-brand-navy"
              : "border-brand-red/30 bg-brand-red/5 text-brand-red"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Add / Edit Review Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs no-print"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-text-primary">
            {editingId ? "Edit Student Review" : "Add Student Review"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-semibold text-text-muted hover:text-brand-navy"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cancel Edit</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase text-text-muted">
              Reviewer Name
            </label>
            <input
              type="text"
              required
              value={form.studentName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, studentName: e.target.value }))
              }
              placeholder="e.g. Tanvir Ahmed"
              className="mt-1 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-text-muted">
              Batch / Course Tag
            </label>
            <input
              type="text"
              required
              value={form.courseOrScoreTag}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  courseOrScoreTag: e.target.value,
                }))
              }
              placeholder="e.g. IELTS Academic · Band 7.0"
              className="mt-1 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-text-muted">
              Rating (1–5)
            </label>
            <div className="mt-2 flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((starValue) => {
                const active = starValue <= form.rating;
                return (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, rating: starValue }))
                    }
                    aria-label={`Set rating to ${starValue} star${starValue > 1 ? "s" : ""}`}
                    className="rounded-md p-1 transition-transform hover:scale-110 focus:outline-none"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        active
                          ? "fill-brand-red text-brand-red"
                          : "text-border-mist"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
              <span className="ml-1 text-xs font-semibold text-text-muted">
                {form.rating}/5
              </span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-text-muted">
            Review Text
          </label>
          <textarea
            rows={3}
            required
            value={form.comment}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, comment: e.target.value }))
            }
            placeholder="Write the student's review or band score feedback..."
            className="mt-1 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
          />
        </div>

        {/* Optional Avatar Input (URL or Cloudinary Upload) */}
        <div className="rounded-xl border border-border-mist bg-bg-soft p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase text-text-muted">
              Reviewer Avatar (Optional)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setAvatarMode("url");
                  setAvatarFile(null);
                }}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  avatarMode === "url"
                    ? "border-brand-navy bg-brand-navy text-white"
                    : "border-border-mist bg-bg-light text-text-primary"
                }`}
              >
                <Link2 className="h-3 w-3" aria-hidden="true" />
                <span>Avatar URL</span>
              </button>
              <button
                type="button"
                onClick={() => setAvatarMode("upload")}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  avatarMode === "upload"
                    ? "border-brand-navy bg-brand-navy text-white"
                    : "border-border-mist bg-bg-light text-text-primary"
                }`}
              >
                <Upload className="h-3 w-3" aria-hidden="true" />
                <span>Upload Image</span>
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            {avatarPreviewUrl ? (
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-border-mist bg-bg-light">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={avatarPreviewUrl}
                  alt="Avatar preview"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-white">
                {getInitials(form.studentName)}
              </span>
            )}

            <div className="flex-1">
              {avatarMode === "url" ? (
                <input
                  type="url"
                  value={clearAvatar ? "" : form.avatarUrl}
                  onChange={(e) => {
                    setClearAvatar(false);
                    setForm((prev) => ({ ...prev, avatarUrl: e.target.value }));
                  }}
                  placeholder="https://example.com/student-photo.jpg"
                  className="w-full rounded-lg border border-border-mist bg-bg-light px-3 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
                />
              ) : (
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={(e) => {
                    setClearAvatar(false);
                    setAvatarFile(e.target.files?.[0] || null);
                  }}
                  className="block w-full cursor-pointer rounded-lg border border-dashed border-border-mist bg-bg-light p-2 text-xs text-text-muted file:mr-3 file:rounded-md file:border-0 file:bg-brand-navy file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                />
              )}
            </div>

            {avatarPreviewUrl && (
              <button
                type="button"
                onClick={() => {
                  setAvatarFile(null);
                  setClearAvatar(true);
                  setForm((prev) => ({ ...prev, avatarUrl: "" }));
                  if (avatarInputRef.current) avatarInputRef.current.value = "";
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-border-mist bg-bg-light px-2.5 py-1.5 text-xs font-semibold text-text-muted hover:border-brand-red hover:text-brand-red"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-text-primary">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, isPublished: e.target.checked }))
              }
              className="h-4 w-4 rounded border-border-mist accent-brand-navy"
            />
            <span>Show in Homepage Reviews Section</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{editingId ? "Update Review" : "Add Review"}</span>
          </button>
        </div>
      </form>

      {/* Printable List of Reviews */}
      <div
        ref={printRef}
        className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs"
      >
        <div className="mb-4 hidden border-b-2 border-brand-navy pb-3 print:block">
          <h2 className="text-lg font-extrabold text-brand-navy">
            {siteConfig.academyName} — Verified Student Reviews
          </h2>
          <p className="text-xs text-text-muted">
            Lead Instructor: {DEFAULT_INSTRUCTOR_NAME} ·{" "}
            {siteConfig.contact.phoneDisplay}
          </p>
        </div>

        <h2 className="text-base font-bold text-text-primary no-print">
          Saved Student Reviews ({items.length})
        </h2>

        {items.length > 0 ? (
          <ul className="mt-4 space-y-3">
            {items.map((item, idx) => (
              <li
                key={item._id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border-mist bg-bg-soft p-4 sm:flex-row sm:items-start"
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  {item.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.avatarUrl}
                      alt={item.studentName}
                      className="h-10 w-10 shrink-0 rounded-full border border-border-mist object-cover"
                    />
                  ) : (
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-white">
                      {getInitials(item.studentName)}
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-text-muted">
                        #{idx + 1}
                      </span>
                      <span className="text-sm font-bold text-text-primary">
                        {item.studentName}
                      </span>
                      <span className="rounded-full bg-brand-navy px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        {item.courseOrScoreTag}
                      </span>
                      <span className="inline-flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s <= (item.rating || 5)
                                ? "fill-brand-red text-brand-red"
                                : "text-border-mist"
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </span>
                      {!item.isPublished && (
                        <span className="rounded bg-brand-red/10 px-2 py-0.5 text-[11px] font-semibold text-brand-red">
                          Hidden
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-text-primary">
                      &ldquo;{item.comment}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 no-print">
                  <button
                    type="button"
                    disabled={togglingId === item._id}
                    onClick={() => handleToggleVisibility(item)}
                    aria-label={item.isPublished ? "Hide review" : "Show review"}
                    title={item.isPublished ? "Hide review" : "Publish review"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-navy hover:text-brand-navy disabled:opacity-40"
                  >
                    {item.isPublished ? (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={reordering || idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    aria-label="Move up"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-navy hover:text-brand-navy disabled:opacity-40"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={reordering || idx === items.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    aria-label="Move down"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-navy hover:text-brand-navy disabled:opacity-40"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(item._id);
                      setAvatarMode("url");
                      setAvatarFile(null);
                      setClearAvatar(false);
                      setForm({
                        studentName: item.studentName || "",
                        courseOrScoreTag: item.courseOrScoreTag || "",
                        rating: item.rating || 5,
                        comment: item.comment || "",
                        avatarUrl: item.avatarUrl || "",
                        isPublished: item.isPublished !== false,
                      });
                    }}
                    aria-label={`Edit ${item.studentName}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-navy hover:text-brand-navy"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    aria-label={`Delete ${item.studentName}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-red hover:text-brand-red"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-lg border border-dashed border-border-mist bg-bg-soft py-10 text-center text-sm text-text-muted">
            No student reviews added yet. Use the form above to add your first
            student review.
          </p>
        )}
      </div>
    </div>
  );
}
