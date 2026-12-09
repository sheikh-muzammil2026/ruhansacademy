"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  ExternalLink,
  FolderPlus,
  Video,
  ListVideo,
  PlayCircle,
  Globe,
  Search,
  X,
} from "lucide-react";
import { adminRequest } from "@/lib/adminApi";
import { useToast } from "@/context/ToastContext";
import ConfirmModal from "@/components/common/ConfirmModal";
import AdminFetchErrorBanner from "@/components/admin/AdminFetchErrorBanner";

const EMPTY_VIDEO_FORM = {
  title: "",
  categoryId: "",
  description: "",
  sourceUrl: "",
  durationLabel: "",
  isPublished: true,
};

export default function CoursesManager({
  initialCategories = [],
  initialVideos = [],
  fetchError = null,
}) {
  const router = useRouter();
  const toast = useToast();
  const categoryFormRef = useRef(null);
  const videoFormRef = useRef(null);

  const [categories, setCategories] = useState(initialCategories);
  const [videos, setVideos] = useState(initialVideos);
  const [filterCatId, setFilterCatId] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Category Form State
  const [editingCatId, setEditingCatId] = useState(null);
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");
  const [catSaving, setCatSaving] = useState(false);

  // Video Form State
  const [editingVideoId, setEditingVideoId] = useState(null);
  const [videoForm, setVideoForm] = useState({
    ...EMPTY_VIDEO_FORM,
    categoryId: initialCategories[0]?._id || "",
  });
  const [videoSaving, setVideoSaving] = useState(false);

  // Delete Confirmation Modal State
  const [deleteTarget, setDeleteTarget] = useState(null); // { type: "category"|"video", id, label }
  const [deleting, setDeleting] = useState(false);

  const filteredVideos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return videos.filter((v) => {
      const matchesCat =
        filterCatId === "all" || String(v.categoryId) === String(filterCatId);
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        String(v.title || "").toLowerCase().includes(query) ||
        String(v.description || "").toLowerCase().includes(query) ||
        String(v.category?.name || "").toLowerCase().includes(query)
      );
    });
  }, [videos, filterCatId, searchQuery]);

  function resetCategoryForm() {
    setEditingCatId(null);
    setCatName("");
    setCatDesc("");
  }

  function resetVideoForm(nextCategories = categories) {
    setEditingVideoId(null);
    setVideoForm({
      ...EMPTY_VIDEO_FORM,
      categoryId: nextCategories[0]?._id || "",
    });
  }

  async function handleSaveCategory(event) {
    event.preventDefault();
    setCatSaving(true);

    try {
      if (editingCatId) {
        const res = await adminRequest(`/admin/course-categories/${editingCatId}`, {
          method: "PUT",
          body: { name: catName, description: catDesc },
        });
        const updatedCategory = res.data;
        setCategories((prev) =>
          prev.map((c) => (c._id === editingCatId ? updatedCategory : c))
        );
        // Keep embedded category labels synchronized on all video cards immediately
        setVideos((prev) =>
          prev.map((v) =>
            String(v.categoryId) === String(editingCatId)
              ? {
                  ...v,
                  category: {
                    _id: updatedCategory._id,
                    name: updatedCategory.name,
                    slug: updatedCategory.slug,
                  },
                }
              : v
          )
        );
        toast.success("Course category updated.");
      } else {
        const res = await adminRequest("/admin/course-categories", {
          method: "POST",
          body: { name: catName, description: catDesc },
        });
        setCategories((prev) => [...prev, res.data]);
        if (!videoForm.categoryId) {
          setVideoForm((prev) => ({ ...prev, categoryId: res.data._id }));
        }
        toast.success("Course category created.");
      }
      resetCategoryForm();
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not save course category.");
    } finally {
      setCatSaving(false);
    }
  }

  async function handleSaveVideo(event) {
    event.preventDefault();
    setVideoSaving(true);

    try {
      if (editingVideoId) {
        const res = await adminRequest(`/admin/course-videos/${editingVideoId}`, {
          method: "PUT",
          body: videoForm,
        });
        setVideos((prev) =>
          prev.map((v) => (v._id === editingVideoId ? res.data : v))
        );
        toast.success("Course video updated.");
      } else {
        const res = await adminRequest("/admin/course-videos", {
          method: "POST",
          body: videoForm,
        });
        setVideos((prev) => [res.data, ...prev]);
        toast.success("Course video parsed and published successfully.");
      }
      resetVideoForm();
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not save course video.");
    } finally {
      setVideoSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      if (deleteTarget.type === "category") {
        await adminRequest(`/admin/course-categories/${deleteTarget.id}`, {
          method: "DELETE",
        });
        const remaining = categories.filter((c) => c._id !== deleteTarget.id);
        setCategories(remaining);
        if (editingCatId === deleteTarget.id) resetCategoryForm();
        if (String(filterCatId) === String(deleteTarget.id)) {
          setFilterCatId("all");
        }
        if (String(videoForm.categoryId) === String(deleteTarget.id)) {
          setVideoForm((prev) => ({
            ...prev,
            categoryId: remaining[0]?._id || "",
          }));
        }
        toast.success("Course category deleted.");
      } else {
        await adminRequest(`/admin/course-videos/${deleteTarget.id}`, {
          method: "DELETE",
        });
        setVideos((prev) => prev.filter((v) => v._id !== deleteTarget.id));
        if (editingVideoId === deleteTarget.id) resetVideoForm();
        toast.success("Course video deleted.");
      }
      setDeleteTarget(null);
      router.refresh();
    } catch (err) {
      toast.error(
        err?.message ||
          (deleteTarget.type === "category"
            ? "Could not delete category."
            : "Could not delete course video.")
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <AdminFetchErrorBanner message={fetchError} />

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
          Course Categories &amp; Videos
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Organize classes by category and paste YouTube video, YouTube playlist,
          or Facebook video links.
        </p>
      </div>

      {/* Top Row: Category Manager + Add/Edit Video Form */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Category Manager */}
        <div
          ref={categoryFormRef}
          className="space-y-5 rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs lg:col-span-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-text-primary">
              <FolderPlus className="h-4 w-4 text-brand-red" aria-hidden="true" />
              <span>
                {editingCatId ? "Edit Category" : "Course Categories"}
              </span>
            </h2>
            {editingCatId && (
              <button
                type="button"
                onClick={resetCategoryForm}
                className="inline-flex items-center gap-1 text-xs font-semibold text-text-muted hover:text-brand-navy"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cancel</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSaveCategory} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-text-muted">
                Category Name
              </label>
              <input
                type="text"
                required
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="e.g. IELTS Writing"
                className="mt-1 w-full rounded-lg border border-border-mist px-3 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-text-muted">
                Short Note (Optional)
              </label>
              <input
                type="text"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Task 1 & Task 2 structures"
                className="mt-1 w-full rounded-lg border border-border-mist px-3 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={catSaving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover disabled:opacity-60"
            >
              {catSaving ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{editingCatId ? "Update Category" : "Add Category"}</span>
            </button>
          </form>

          {categories.length > 0 ? (
            <ul className="divide-y divide-border-mist border-t border-border-mist pt-3">
              {categories.map((cat) => (
                <li
                  key={cat._id}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-text-primary">
                      {cat.name}
                    </p>
                    <p className="truncate text-xs text-text-muted">
                      {cat.slug}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(cat._id);
                        setCatName(cat.name);
                        setCatDesc(cat.description || "");
                        categoryFormRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "nearest",
                        });
                      }}
                      aria-label={`Edit ${cat.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist text-text-muted hover:border-brand-navy hover:text-brand-navy"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDeleteTarget({
                          type: "category",
                          id: cat._id,
                          label: cat.name,
                        })
                      }
                      aria-label={`Delete ${cat.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist text-text-muted hover:border-brand-red hover:text-brand-red"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-xl border border-dashed border-border-mist bg-bg-soft p-5 text-center">
              <p className="text-xs font-semibold text-text-primary">
                No categories created yet
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Add your first category above before publishing course videos.
              </p>
            </div>
          )}
        </div>

        {/* Add / Edit Course Video Form */}
        <div
          ref={videoFormRef}
          className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-text-primary">
              <Video className="h-4 w-4 text-brand-red" aria-hidden="true" />
              <span>
                {editingVideoId ? "Edit Course Video" : "Add Course Video"}
              </span>
            </h2>
            {editingVideoId && (
              <button
                type="button"
                onClick={() => resetVideoForm()}
                className="inline-flex items-center gap-1 text-xs font-semibold text-text-muted hover:text-brand-navy"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cancel Edit</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSaveVideo} className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase text-text-muted">
                  Video Title
                </label>
                <input
                  type="text"
                  required
                  value={videoForm.title}
                  onChange={(e) =>
                    setVideoForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="IELTS Writing Task 2: Opinion Essay Band 7 Structure"
                  className="mt-1 w-full rounded-lg border border-border-mist px-3 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-text-muted">
                  Category
                </label>
                <select
                  required
                  value={videoForm.categoryId}
                  onChange={(e) =>
                    setVideoForm((prev) => ({
                      ...prev,
                      categoryId: e.target.value,
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-border-mist bg-bg-light px-3 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-text-muted">
                YouTube Video / Playlist or Facebook URL
              </label>
              <input
                type="url"
                required
                value={videoForm.sourceUrl}
                onChange={(e) =>
                  setVideoForm((prev) => ({ ...prev, sourceUrl: e.target.value }))
                }
                placeholder="https://www.youtube.com/watch?v=... or https://www.youtube.com/playlist?list=..."
                className="mt-1 w-full rounded-lg border border-border-mist px-3 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase text-text-muted">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={videoForm.description}
                  onChange={(e) =>
                    setVideoForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Brief summary of what students learn in this lesson"
                  className="mt-1 w-full rounded-lg border border-border-mist px-3 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
                />
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-muted">
                    Duration (Optional)
                  </label>
                  <input
                    type="text"
                    value={videoForm.durationLabel}
                    onChange={(e) =>
                      setVideoForm((prev) => ({
                        ...prev,
                        durationLabel: e.target.value,
                      }))
                    }
                    placeholder="22 min"
                    className="mt-1 w-full rounded-lg border border-border-mist px-3 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-text-primary">
                  <input
                    type="checkbox"
                    checked={videoForm.isPublished}
                    onChange={(e) =>
                      setVideoForm((prev) => ({
                        ...prev,
                        isPublished: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-border-mist accent-brand-navy"
                  />
                  <span>Publish on Homepage</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={videoSaving || categories.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover disabled:opacity-60"
            >
              {videoSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Validating &amp; Saving...</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {editingVideoId ? "Update Course Video" : "Add Course Video"}
                  </span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Course Videos Table/List */}
      <div className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <h2 className="text-base font-bold text-text-primary">
            Published &amp; Draft Videos ({filteredVideos.length})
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
                placeholder="Search videos..."
                aria-label="Search course videos"
                className="w-full rounded-lg border border-border-mist bg-bg-soft py-2 pl-8 pr-3 text-xs text-text-primary placeholder:text-text-muted focus:border-brand-navy focus:outline-none sm:w-52"
              />
            </div>

            <select
              value={filterCatId}
              onChange={(e) => setFilterCatId(e.target.value)}
              aria-label="Filter videos by category"
              className="rounded-lg border border-border-mist bg-bg-soft px-3 py-2 text-xs font-semibold text-text-primary focus:border-brand-navy focus:outline-none"
            >
              <option value="all">All Categories ({videos.length})</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredVideos.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredVideos.map((video) => {
              const isYouTube = video.platform === "youtube";
              return (
                <div
                  key={video._id}
                  className="flex flex-col justify-between rounded-xl border border-border-mist bg-bg-soft p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded bg-brand-navy px-2 py-0.5 text-[11px] font-semibold text-white">
                          {isYouTube ? (
                            <PlayCircle
                              className="h-3 w-3 text-brand-red"
                              aria-hidden="true"
                            />
                          ) : (
                            <Globe
                              className="h-3 w-3 text-white"
                              aria-hidden="true"
                            />
                          )}
                          <span>{isYouTube ? "YouTube" : "Facebook"}</span>
                        </span>
                        <span className="rounded bg-bg-light px-2 py-0.5 text-[11px] font-semibold text-brand-navy">
                          {video.category?.name || "Uncategorized"}
                        </span>
                        {video.isPlaylist && (
                          <span className="inline-flex items-center gap-1 rounded bg-brand-red/10 px-2 py-0.5 text-[11px] font-semibold text-brand-red">
                            <ListVideo className="h-3 w-3" aria-hidden="true" />
                            <span>Playlist</span>
                          </span>
                        )}
                        {!video.isPublished && (
                          <span className="rounded bg-brand-red/10 px-2 py-0.5 text-[11px] font-semibold text-brand-red">
                            Draft
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingVideoId(video._id);
                            setVideoForm({
                              title: video.title || "",
                              categoryId: String(video.categoryId || ""),
                              description: video.description || "",
                              sourceUrl: video.sourceUrl || "",
                              durationLabel: video.durationLabel || "",
                              isPublished: video.isPublished !== false,
                            });
                            videoFormRef.current?.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            });
                          }}
                          aria-label={`Edit ${video.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-navy hover:text-brand-navy"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              type: "video",
                              id: video._id,
                              label: video.title,
                            })
                          }
                          aria-label={`Delete ${video.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-red hover:text-brand-red"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-2.5 text-sm font-bold text-text-primary">
                      {video.title}
                    </h3>
                    {video.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-text-muted">
                        {video.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-border-mist pt-2.5 text-xs text-text-muted">
                    <span>{video.durationLabel || "Self-paced"}</span>
                    <a
                      href={video.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-brand-navy hover:text-brand-red"
                    >
                      <span>Open Source</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-border-mist bg-bg-soft px-6 py-12 text-center">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-navy/10 text-brand-navy">
              <Video className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm font-bold text-text-primary">
              {videos.length > 0
                ? "No matching videos found"
                : "No course videos added yet"}
            </p>
            <p className="mt-1 max-w-md text-xs text-text-muted">
              {videos.length > 0
                ? "Try clearing your search query or selecting a different category."
                : "Paste a YouTube or Facebook video link above to publish your first class."}
            </p>
          </div>
        )}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={
          deleteTarget?.type === "category"
            ? "Delete Course Category?"
            : "Delete Course Video?"
        }
        description={
          deleteTarget?.type === "category"
            ? `Are you sure you want to delete "${deleteTarget?.label}"? Categories with linked videos cannot be deleted until those videos are moved or removed.`
            : `Are you sure you want to permanently delete "${deleteTarget?.label}"? This action cannot be undone.`
        }
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
