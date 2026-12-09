"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Upload,
  Link2,
  Pencil,
  Trash2,
  Loader2,
  Film,
  Image as ImageIcon,
  Images,
  Search,
  X,
} from "lucide-react";
import { adminRequest } from "@/lib/adminApi";
import { useToast } from "@/context/ToastContext";
import ConfirmModal from "@/components/common/ConfirmModal";
import AdminFetchErrorBanner from "@/components/admin/AdminFetchErrorBanner";

const TAG_SUGGESTIONS = ["Scorecard", "Live Class", "Milestone", "Highlight"];

const EMPTY_FORM = {
  title: "",
  tag: "Scorecard",
  caption: "",
  mediaType: "video",
  externalUrl: "",
  isPublished: true,
};

export default function GalleryManager({
  initialGallery = [],
  fetchError = null,
}) {
  const router = useRouter();
  const toast = useToast();
  const formRef = useRef(null);
  const fileInputRef = useRef(null);

  const [items, setItems] = useState(initialGallery);
  const [mediaFilter, setMediaFilter] = useState("all"); // "all" | "image" | "video"
  const [searchQuery, setSearchQuery] = useState("");
  const [sourceMode, setSourceMode] = useState("upload"); // "upload" | "external"
  const [editingId, setEditingId] = useState(null);
  const [existingMedia, setExistingMedia] = useState(null); // { thumb, mediaType, title }
  const [form, setForm] = useState(EMPTY_FORM);
  const [selectedFile, setSelectedFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesType =
        mediaFilter === "all" || item.mediaType === mediaFilter;
      if (!matchesType) return false;
      if (!query) return true;
      return (
        String(item.title || "").toLowerCase().includes(query) ||
        String(item.tag || "").toLowerCase().includes(query) ||
        String(item.caption || "").toLowerCase().includes(query)
      );
    });
  }, [items, mediaFilter, searchQuery]);

  const imageCount = useMemo(
    () => items.filter((item) => item.mediaType === "image").length,
    [items]
  );
  const videoCount = useMemo(
    () => items.filter((item) => item.mediaType === "video").length,
    [items]
  );

  const previewUrl = useMemo(() => {
    if (!selectedFile) return "";
    return URL.createObjectURL(selectedFile);
  }, [selectedFile]);

  useEffect(() => {
    if (!previewUrl) return undefined;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function resetForm() {
    setEditingId(null);
    setExistingMedia(null);
    setForm(EMPTY_FORM);
    setSelectedFile(null);
    setSourceMode("upload");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("title", form.title.trim());
      formData.append("tag", form.tag.trim() || "Highlight");
      formData.append("caption", form.caption.trim());
      formData.append("isPublished", String(form.isPublished));

      if (sourceMode === "upload" && selectedFile) {
        formData.append("media", selectedFile);
      } else if (sourceMode === "external" && form.externalUrl.trim()) {
        formData.append("externalUrl", form.externalUrl.trim());
        formData.append("mediaType", form.mediaType);
      } else if (!editingId) {
        throw new Error(
          sourceMode === "upload"
            ? "Please choose an image or video file to upload."
            : "Please enter a valid video or image URL."
        );
      }

      if (editingId) {
        const res = await adminRequest(`/admin/gallery/${editingId}`, {
          method: "PUT",
          body: formData,
          isFormData: true,
        });
        setItems((prev) =>
          prev.map((item) => (item._id === editingId ? res.data : item))
        );
        toast.success("Gallery item updated.");
      } else {
        const res = await adminRequest("/admin/gallery", {
          method: "POST",
          body: formData,
          isFormData: true,
        });
        setItems((prev) => [res.data, ...prev]);
        toast.success("Gallery media uploaded and published.");
      }

      resetForm();
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not save gallery item.");
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminRequest(`/admin/gallery/${deleteTarget._id}`, {
        method: "DELETE",
      });
      setItems((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      if (editingId === deleteTarget._id) resetForm();
      toast.success("Gallery item deleted.");
      setDeleteTarget(null);
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not delete gallery item.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <AdminFetchErrorBanner message={fetchError} />

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
          Gallery Media Manager
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Upload IELTS scorecards, class photos, or videos (Cloudinary/Multer),
          or attach YouTube and Facebook clips with captions.
        </p>
      </div>

      {/* Upload / Attach Media Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-text-primary">
            {editingId ? "Edit Gallery Item" : "Add Gallery Photo or Video"}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSourceMode("upload")}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                sourceMode === "upload"
                  ? "border-brand-navy bg-brand-navy text-white"
                  : "border-border-mist bg-bg-soft text-text-primary hover:border-brand-navy"
              }`}
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload File</span>
            </button>

            <button
              type="button"
              onClick={() => setSourceMode("external")}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                sourceMode === "external"
                  ? "border-brand-navy bg-brand-navy text-white"
                  : "border-border-mist bg-bg-soft text-text-primary hover:border-brand-navy"
              }`}
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Video / Image Link</span>
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-text-muted hover:text-brand-navy"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cancel</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-text-muted">
              Title
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="e.g. Band 7.0 IELTS Scorecard — Batch 38"
              className="mt-1 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-text-muted">
              Tag
            </label>
            <div className="mt-1 flex items-center gap-2">
              <input
                type="text"
                value={form.tag}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, tag: e.target.value }))
                }
                placeholder="Scorecard"
                className="w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {TAG_SUGGESTIONS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, tag }))}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                    form.tag === tag
                      ? "bg-brand-navy text-white"
                      : "bg-bg-soft text-text-muted hover:text-brand-navy"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {sourceMode === "upload" ? (
          <div>
            <label className="block text-xs font-semibold uppercase text-text-muted">
              Image or Video File{" "}
              {editingId ? "(Leave empty to keep existing media)" : ""}
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              className="mt-1.5 block w-full cursor-pointer rounded-lg border border-dashed border-border-mist bg-bg-soft p-3 text-sm text-text-muted file:mr-4 file:rounded-md file:border-0 file:bg-brand-navy file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-navy-hover"
            />
            <p className="mt-1 text-xs text-text-muted">
              Supported: JPG, PNG, WebP, GIF, MP4, WebM, MOV (max 50 MB).
            </p>

            {previewUrl && selectedFile ? (
              <div className="mt-3 max-w-sm overflow-hidden rounded-lg border border-border-mist bg-brand-navy">
                {selectedFile.type.startsWith("video/") ? (
                  <video
                    src={previewUrl}
                    controls
                    className="aspect-video w-full object-contain"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt="Selected preview"
                    className="aspect-video w-full object-cover"
                  />
                )}
              </div>
            ) : (
              editingId &&
              existingMedia?.thumb && (
                <div className="mt-3 max-w-xs overflow-hidden rounded-lg border border-border-mist bg-bg-soft p-2">
                  <p className="mb-1.5 text-[11px] font-semibold uppercase text-text-muted">
                    Current Saved Media
                  </p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={existingMedia.thumb}
                    alt={existingMedia.title || "Current media"}
                    className="aspect-video w-full rounded object-cover"
                  />
                </div>
              )
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-text-muted">
                Media Type
              </label>
              <select
                value={form.mediaType}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, mediaType: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-border-mist bg-bg-light px-3 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              >
                <option value="video">YouTube / Facebook Video</option>
                <option value="image">Direct Image URL</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase text-text-muted">
                Media URL{" "}
                {editingId ? "(Leave empty to keep existing media)" : ""}
              </label>
              <input
                type="url"
                value={form.externalUrl}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, externalUrl: e.target.value }))
                }
                placeholder={
                  form.mediaType === "video"
                    ? "https://www.youtube.com/watch?v=... or Facebook video URL"
                    : "https://example.com/scorecard.jpg"
                }
                className="mt-1 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase text-text-muted">
            Caption (Optional)
          </label>
          <textarea
            rows={2}
            value={form.caption}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, caption: e.target.value }))
            }
            placeholder="Short context displayed below the gallery card and inside the lightbox."
            className="mt-1 w-full rounded-lg border border-border-mist px-3.5 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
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
            <span>Publish to Public Gallery</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{editingId ? "Updating..." : "Uploading..."}</span>
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>
                  {editingId ? "Update Gallery Item" : "Publish to Gallery"}
                </span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Existing Gallery Items Grid */}
      <div className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <h2 className="text-base font-bold text-text-primary">
            Gallery Items ({filteredItems.length})
          </h2>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gallery..."
                aria-label="Search gallery items"
                className="w-full rounded-lg border border-border-mist bg-bg-soft py-1.5 pl-8 pr-3 text-xs text-text-primary placeholder:text-text-muted focus:border-brand-navy focus:outline-none sm:w-48"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: "all", label: `All (${items.length})` },
                { key: "image", label: `Images (${imageCount})` },
                { key: "video", label: `Videos (${videoCount})` },
              ].map((tab) => {
                const active = mediaFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setMediaFilter(tab.key)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "border-brand-navy bg-brand-navy text-white"
                        : "border-border-mist bg-bg-soft text-text-primary hover:border-brand-navy"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const isVideo = item.mediaType === "video";
              const thumb = item.thumbnailUrl || (!isVideo ? item.mediaUrl : "");

              return (
                <div
                  key={item._id}
                  className="flex h-full flex-col overflow-hidden rounded-xl border border-border-mist bg-bg-soft"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-navy">
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={thumb}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center text-white/75">
                        <Film className="h-7 w-7 text-brand-red" aria-hidden="true" />
                        <span className="mt-1.5 text-xs">Uploaded Video</span>
                      </div>
                    )}

                    <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded bg-brand-navy/90 px-2 py-0.5 text-[11px] font-semibold text-white">
                      {isVideo ? (
                        <Film className="h-3 w-3 text-brand-red" aria-hidden="true" />
                      ) : (
                        <ImageIcon
                          className="h-3 w-3 text-brand-red"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.tag || "Highlight"}</span>
                    </span>

                    {!item.isPublished && (
                      <span className="absolute right-2.5 top-2.5 rounded bg-brand-red px-2 py-0.5 text-[11px] font-semibold text-white">
                        Hidden
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="line-clamp-1 text-sm font-bold text-text-primary">
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p className="mt-1 line-clamp-2 text-xs text-text-muted">
                          {item.caption}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-border-mist pt-3">
                      <span className="text-[11px] font-semibold uppercase text-text-muted">
                        {item.platform}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(item._id);
                            setExistingMedia({
                              thumb,
                              mediaType: item.mediaType,
                              title: item.title,
                            });
                            setSourceMode(
                              item.sourceType === "external"
                                ? "external"
                                : "upload"
                            );
                            setForm({
                              title: item.title || "",
                              tag: item.tag || "Highlight",
                              caption: item.caption || "",
                              mediaType: item.mediaType || "video",
                              externalUrl:
                                item.sourceType === "external"
                                  ? item.mediaUrl || ""
                                  : "",
                              isPublished: item.isPublished !== false,
                            });
                            setSelectedFile(null);
                            formRef.current?.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            });
                          }}
                          aria-label={`Edit ${item.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-navy hover:text-brand-navy"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete ${item.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-red hover:text-brand-red"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-border-mist bg-bg-soft px-6 py-12 text-center">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-navy/10 text-brand-navy">
              <Images className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm font-bold text-text-primary">
              {items.length > 0
                ? "No matching gallery items found"
                : "No gallery photos or videos yet"}
            </p>
            <p className="mt-1 max-w-md text-xs text-text-muted">
              {items.length > 0
                ? "Try clearing your search or switching the media filter."
                : "Upload your first scorecard, photo, or class clip above."}
            </p>
          </div>
        )}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Gallery Item?"
        description={`Are you sure you want to permanently delete "${deleteTarget?.title || ""}"? Any uploaded media file will also be removed.`}
        confirmLabel="Delete Item"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
