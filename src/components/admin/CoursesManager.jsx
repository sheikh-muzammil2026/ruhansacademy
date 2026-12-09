"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  FolderPlus,
  Video,
  ListVideo,
  X,
} from "lucide-react";
import { FaYoutube, FaFacebookF } from "react-icons/fa";
import { adminRequest } from "@/lib/adminApi";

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
}) {
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [videos, setVideos] = useState(initialVideos);
  const [filterCatId, setFilterCatId] = useState("all");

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

  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const filteredVideos = useMemo(() => {
    if (filterCatId === "all") return videos;
    return videos.filter((v) => String(v.categoryId) === String(filterCatId));
  }, [videos, filterCatId]);

  function resetCategoryForm() {
    setEditingCatId(null);
    setCatName("");
    setCatDesc("");
  }

  function resetVideoForm() {
    setEditingVideoId(null);
    setVideoForm({
      ...EMPTY_VIDEO_FORM,
      categoryId: categories[0]?._id || "",
    });
  }

  async function handleSaveCategory(event) {
    event.preventDefault();
    setCatSaving(true);
    setFeedback({ type: "", message: "" });

    try {
      if (editingCatId) {
        const res = await adminRequest(`/admin/course-categories/${editingCatId}`, {
          method: "PUT",
          body: { name: catName, description: catDesc },
        });
        setCategories((prev) =>
          prev.map((c) => (c._id === editingCatId ? res.data : c))
        );
        setFeedback({ type: "success", message: "Course category updated." });
      } else {
        const res = await adminRequest("/admin/course-categories", {
          method: "POST",
          body: { name: catName, description: catDesc },
        });
        setCategories((prev) => [...prev, res.data]);
        if (!videoForm.categoryId) {
          setVideoForm((prev) => ({ ...prev, categoryId: res.data._id }));
        }
        setFeedback({ type: "success", message: "Course category created." });
      }
      resetCategoryForm();
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not save course category.",
      });
    } finally {
      setCatSaving(false);
    }
  }

  async function handleDeleteCategory(id) {
    setFeedback({ type: "", message: "" });
    try {
      await adminRequest(`/admin/course-categories/${id}`, {
        method: "DELETE",
      });
      setCategories((prev) => prev.filter((c) => c._id !== id));
      if (editingCatId === id) resetCategoryForm();
      setFeedback({ type: "success", message: "Course category deleted." });
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not delete category.",
      });
    }
  }

  async function handleSaveVideo(event) {
    event.preventDefault();
    setVideoSaving(true);
    setFeedback({ type: "", message: "" });

    try {
      if (editingVideoId) {
        const res = await adminRequest(`/admin/course-videos/${editingVideoId}`, {
          method: "PUT",
          body: videoForm,
        });
        setVideos((prev) =>
          prev.map((v) => (v._id === editingVideoId ? res.data : v))
        );
        setFeedback({ type: "success", message: "Course video updated." });
      } else {
        const res = await adminRequest("/admin/course-videos", {
          method: "POST",
          body: videoForm,
        });
        setVideos((prev) => [res.data, ...prev]);
        setFeedback({
          type: "success",
          message: "Course video parsed and published successfully.",
        });
      }
      resetVideoForm();
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not save course video.",
      });
    } finally {
      setVideoSaving(false);
    }
  }

  async function handleDeleteVideo(id) {
    setFeedback({ type: "", message: "" });
    try {
      await adminRequest(`/admin/course-videos/${id}`, { method: "DELETE" });
      setVideos((prev) => prev.filter((v) => v._id !== id));
      if (editingVideoId === id) resetVideoForm();
      setFeedback({ type: "success", message: "Course video deleted." });
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Could not delete course video.",
      });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
          Course Categories &amp; Videos
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Organize classes by category and paste YouTube video, YouTube playlist,
          or Facebook video links.
        </p>
      </div>

      {feedback.message && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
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

      {/* Top Row: Category Manager + Add/Edit Video Form */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Category Manager */}
        <div className="space-y-5 rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs lg:col-span-5">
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
                  <p className="truncate text-xs text-text-muted">{cat.slug}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCatId(cat._id);
                      setCatName(cat.name);
                      setCatDesc(cat.description || "");
                    }}
                    aria-label={`Edit ${cat.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist text-text-muted hover:border-brand-navy hover:text-brand-navy"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat._id)}
                    aria-label={`Delete ${cat.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist text-text-muted hover:border-brand-red hover:text-brand-red"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Add / Edit Course Video Form */}
        <div className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs lg:col-span-7">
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
                onClick={resetVideoForm}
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
              disabled={videoSaving}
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
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-base font-bold text-text-primary">
            Published &amp; Draft Videos ({filteredVideos.length})
          </h2>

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
                            <FaYoutube
                              className="h-3 w-3 text-brand-red"
                              aria-hidden="true"
                            />
                          ) : (
                            <FaFacebookF
                              className="h-2.5 w-2.5 text-white"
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
                          }}
                          aria-label={`Edit ${video.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-mist bg-bg-light text-text-muted hover:border-brand-navy hover:text-brand-navy"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteVideo(video._id)}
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
          <p className="mt-5 rounded-lg border border-dashed border-border-mist bg-bg-soft py-10 text-center text-sm text-text-muted">
            No course videos added yet. Paste a YouTube or Facebook video link
            above to publish your first class.
          </p>
        )}
      </div>
    </div>
  );
}
