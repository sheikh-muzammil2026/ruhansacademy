"use client";

import { useRef, useState } from "react";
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
  X,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { adminRequest } from "@/lib/adminApi";

const EMPTY_FORM = {
  studentName: "",
  courseOrScoreTag: "",
  comment: "",
  isPublished: true,
};

export default function TestimonialsManager({ initialTestimonials = [] }) {
  const router = useRouter();
  const printRef = useRef(null);
  const [items, setItems] = useState(initialTestimonials);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: "Ruhans-Academy-Student-Testimonials",
  });

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setFeedback({ type: "", message: "" });

    try {
      if (editingId) {
        const res = await adminRequest(`/admin/testimonials/${editingId}`, {
          method: "PUT",
          body: form,
        });
        setItems((prev) =>
          prev.map((item) => (item._id === editingId ? res.data : item))
        );
        setFeedback({ type: "success", message: "Student review updated." });
      } else {
        const res = await adminRequest("/admin/testimonials", {
          method: "POST",
          body: form,
        });
        setItems((prev) => [...prev, res.data]);
        setFeedback({
          type: "success",
          message: "Student review added to the homepage marquee.",
        });
      }
      resetForm();
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not save testimonial.",
      });
    } finally {
      setSaving(false);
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
      setFeedback({ type: "success", message: "Marquee order updated." });
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not reorder testimonials.",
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
        message: err?.message || "Could not delete testimonial.",
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center no-print">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Student Testimonials
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Add, edit, or reorder student reviews shown in the homepage
            left-to-right marquee.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          disabled={items.length === 0}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-brand-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover disabled:opacity-50 sm:self-auto"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Print Student Results</span>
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

      {/* Add / Edit Testimonial Form */}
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-text-muted">
              Student Name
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
              Course / Score Tag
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
              placeholder="e.g. Band 4.5 to 6.5"
              className="mt-1 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-text-muted">
            Review Comment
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
            <span>Show in Homepage Marquee</span>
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

      {/* Printable List of Testimonials */}
      <div
        ref={printRef}
        className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs"
      >
        <div className="mb-4 hidden border-b-2 border-brand-navy pb-3 print:block">
          <h2 className="text-lg font-extrabold text-brand-navy">
            {siteConfig.academyName} — Verified Student Results &amp; Testimonials
          </h2>
          <p className="text-xs text-text-muted">
            Lead Instructor: {siteConfig.instructor.name} ·{" "}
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

                <div className="flex shrink-0 items-center gap-1.5 no-print">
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
                      setForm({
                        studentName: item.studentName || "",
                        courseOrScoreTag: item.courseOrScoreTag || "",
                        comment: item.comment || "",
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
            student band score result.
          </p>
        )}
      </div>
    </div>
  );
}
