"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Save,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Loader2,
  Eye,
  EyeOff,
  PlayCircle,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { adminRequest } from "@/lib/adminApi";
import { STAT_ICON_OPTIONS, getStatIconComponent } from "@/lib/statIcons";
import VideoEmbedCard from "@/components/common/VideoEmbedCard";
import { useToast } from "@/context/ToastContext";
import ConfirmModal from "@/components/common/ConfirmModal";
import AdminFetchErrorBanner from "@/components/admin/AdminFetchErrorBanner";

const DEFAULT_HERO = {
  badgeText: "IELTS & Spoken English · Taught in Clear Bengali",
  heading:
    "Structured IELTS Band 6.5+ & Spoken English With Mehedi Alam Ruhan",
  subheading:
    "Learn IELTS Writing, Speaking, Reading, Listening, and everyday Spoken English step by step in clear Bengali—built specifically for Bangladeshi students.",
  instructorName: "Mehedi Alam Ruhan",
  instructorRole: "Founder & Lead IELTS Instructor",
  primaryCtaLabel: "Watch Free Classes",
  primaryCtaHref: "#courses",
  secondaryCtaLabel: "Enroll via WhatsApp",
  secondaryCtaHref: siteConfig.contact.whatsappHref,
  trustHighlights: [
    "Clear Bengali-to-English explanations for every rule",
    "Practical IELTS Writing Task 1 & 2 structures",
    "Direct speaking practice & feedback with Ruhan",
  ],
  introVideoUrl: "",
  introVideoId: "",
  introVideoEmbedUrl: "",
  introVideoThumbnail: "",
  introVideoTitle: "",
  introVideoCaption: "",
  showIntroVideo: true,
};

const DEFAULT_STATS = [
  {
    id: "stat-1",
    label: "Band 6.5+ Achievers",
    value: "450+",
    sublabel: "Verified IELTS scores",
    icon: "award",
    order: 1,
  },
  {
    id: "stat-2",
    label: "Active Students",
    value: "2,800+",
    sublabel: "Bangladesh & overseas",
    icon: "users",
    order: 2,
  },
  {
    id: "stat-3",
    label: "Video Lessons",
    value: "180+",
    sublabel: "IELTS & Spoken modules",
    icon: "video",
    order: 3,
  },
  {
    id: "stat-4",
    label: "Batches Completed",
    value: "45+",
    sublabel: "Small-group coaching",
    icon: "graduationCap",
    order: 4,
  },
];

export default function HeroStatsManager({
  initialSettings,
  fetchError = null,
}) {
  const router = useRouter();
  const toast = useToast();
  const initialHero = {
    ...DEFAULT_HERO,
    ...(initialSettings?.hero || {}),
  };
  const initialStats =
    Array.isArray(initialSettings?.stats) && initialSettings.stats.length > 0
      ? initialSettings.stats
      : DEFAULT_STATS;

  const [hero, setHero] = useState({
    badgeText: initialHero.badgeText || "",
    heading: initialHero.heading || "",
    subheading: initialHero.subheading || "",
    instructorName: initialHero.instructorName || DEFAULT_HERO.instructorName,
    instructorRole: initialHero.instructorRole || DEFAULT_HERO.instructorRole,
    primaryCtaLabel: initialHero.primaryCtaLabel || DEFAULT_HERO.primaryCtaLabel,
    primaryCtaHref: initialHero.primaryCtaHref || DEFAULT_HERO.primaryCtaHref,
    secondaryCtaLabel:
      initialHero.secondaryCtaLabel || DEFAULT_HERO.secondaryCtaLabel,
    secondaryCtaHref:
      initialHero.secondaryCtaHref || siteConfig.contact.whatsappHref,
    trustHighlights:
      Array.isArray(initialHero.trustHighlights) &&
      initialHero.trustHighlights.length > 0
        ? initialHero.trustHighlights
        : DEFAULT_HERO.trustHighlights,
    introVideoUrl: initialHero.introVideoUrl || "",
    introVideoEmbedUrl: initialHero.introVideoEmbedUrl || "",
    introVideoThumbnail: initialHero.introVideoThumbnail || "",
    introVideoTitle: initialHero.introVideoTitle || "",
    introVideoCaption: initialHero.introVideoCaption || "",
    showIntroVideo: initialHero.showIntroVideo !== false,
  });

  const [stats, setStats] = useState(
    initialStats.map((item, idx) => ({
      id: item.id || `stat-${idx + 1}`,
      value: item.value || "",
      label: item.label || "",
      sublabel: item.sublabel || "",
      icon: item.icon || "award",
      order: item.order || idx + 1,
    }))
  );

  const [saving, setSaving] = useState(false);
  const [statToRemove, setStatToRemove] = useState(null); // { index, label }

  function updateHeroField(field, value) {
    setHero((prev) => ({ ...prev, [field]: value }));
  }

  function updateHighlight(index, value) {
    setHero((prev) => {
      const next = [...prev.trustHighlights];
      next[index] = value;
      return { ...prev, trustHighlights: next };
    });
  }

  function addHighlight() {
    if (hero.trustHighlights.length >= 6) return;
    setHero((prev) => ({
      ...prev,
      trustHighlights: [...prev.trustHighlights, ""],
    }));
  }

  function removeHighlight(index) {
    setHero((prev) => ({
      ...prev,
      trustHighlights: prev.trustHighlights.filter((_, i) => i !== index),
    }));
  }

  function updateStatField(index, field, value) {
    setStats((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  }

  function addStatItem() {
    if (stats.length >= 12) return;
    setStats((prev) => [
      ...prev,
      {
        id: `stat-${Date.now()}`,
        value: "",
        label: "",
        sublabel: "",
        icon: "award",
        order: prev.length + 1,
      },
    ]);
  }

  function requestRemoveStat(index) {
    const item = stats[index];
    if (!item) return;
    if (!item.value?.trim() && !item.label?.trim()) {
      removeStatItem(index);
      return;
    }
    setStatToRemove({ index, label: item.label || item.value || `Stat #${index + 1}` });
  }

  function removeStatItem(index) {
    setStats((prev) =>
      prev
        .filter((_, i) => i !== index)
        .map((item, idx) => ({ ...item, order: idx + 1 }))
    );
    setStatToRemove(null);
  }

  function moveStatItem(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= stats.length) return;
    setStats((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next.map((item, idx) => ({ ...item, order: idx + 1 }));
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);

    try {
      const response = await adminRequest("/admin/site-settings", {
        method: "PUT",
        body: {
          hero: {
            badgeText: hero.badgeText,
            heading: hero.heading,
            subheading: hero.subheading,
            instructorName: hero.instructorName,
            instructorRole: hero.instructorRole,
            primaryCtaLabel: hero.primaryCtaLabel,
            primaryCtaHref: hero.primaryCtaHref,
            secondaryCtaLabel: hero.secondaryCtaLabel,
            secondaryCtaHref: hero.secondaryCtaHref,
            trustHighlights: hero.trustHighlights
              .map((h) => h.trim())
              .filter(Boolean),
            introVideoUrl: hero.introVideoUrl.trim(),
            introVideoTitle: hero.introVideoTitle.trim(),
            introVideoCaption: hero.introVideoCaption.trim(),
            showIntroVideo: Boolean(hero.showIntroVideo),
          },
          stats: stats.map((s, idx) => ({
            id: s.id,
            value: s.value.trim(),
            label: s.label.trim(),
            sublabel: s.sublabel.trim(),
            icon: s.icon || "award",
            order: idx + 1,
          })),
        },
      });

      const updated = response?.data;
      if (updated?.hero) {
        setHero((prev) => ({
          ...prev,
          ...updated.hero,
          showIntroVideo: updated.hero.showIntroVideo !== false,
          trustHighlights:
            updated.hero.trustHighlights?.length > 0
              ? updated.hero.trustHighlights
              : prev.trustHighlights,
        }));
      }

      if (Array.isArray(updated?.stats)) {
        setStats(updated.stats);
      }

      toast.success(
        "Hero video and Stats settings saved and published to the homepage."
      );
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Failed to save Hero & Stats settings.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <AdminFetchErrorBanner message={fetchError} />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Hero Video &amp; Stats Settings
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Update the homepage intro copy, YouTube introduction video, CTA links,
            and dynamic statistics strip for {siteConfig.academyName}.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover disabled:opacity-60 sm:self-auto"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save Changes</span>
            </>
          )}
        </button>
      </div>

      {/* Hero Copy & YouTube Video */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs lg:col-span-7">
          <h2 className="text-base font-bold text-text-primary">
            Hero Content &amp; Call-to-Action Links
          </h2>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
              Top Badge Text
            </label>
            <input
              type="text"
              value={hero.badgeText}
              onChange={(e) => updateHeroField("badgeText", e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
              Hero Headline
            </label>
            <input
              type="text"
              required
              value={hero.heading}
              onChange={(e) => updateHeroField("heading", e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
              Hero Subheading
            </label>
            <textarea
              rows={3}
              required
              value={hero.subheading}
              onChange={(e) => updateHeroField("subheading", e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
                Instructor Name
              </label>
              <input
                type="text"
                value={hero.instructorName}
                onChange={(e) =>
                  updateHeroField("instructorName", e.target.value)
                }
                className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
                Instructor Role
              </label>
              <input
                type="text"
                value={hero.instructorRole}
                onChange={(e) =>
                  updateHeroField("instructorRole", e.target.value)
                }
                className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
                Primary CTA Label
              </label>
              <input
                type="text"
                value={hero.primaryCtaLabel}
                onChange={(e) =>
                  updateHeroField("primaryCtaLabel", e.target.value)
                }
                className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
                Primary CTA Link
              </label>
              <input
                type="text"
                value={hero.primaryCtaHref}
                onChange={(e) =>
                  updateHeroField("primaryCtaHref", e.target.value)
                }
                className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
                Secondary CTA Label
              </label>
              <input
                type="text"
                value={hero.secondaryCtaLabel}
                onChange={(e) =>
                  updateHeroField("secondaryCtaLabel", e.target.value)
                }
                className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
                Secondary CTA Link
              </label>
              <input
                type="text"
                value={hero.secondaryCtaHref}
                onChange={(e) =>
                  updateHeroField("secondaryCtaHref", e.target.value)
                }
                className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
              />
            </div>
          </div>

          {/* Trust Highlights */}
          <div className="border-t border-border-mist pt-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                Trust Highlights (Max 6)
              </label>
              <button
                type="button"
                onClick={addHighlight}
                disabled={hero.trustHighlights.length >= 6}
                className="inline-flex items-center gap-1 rounded-md border border-border-mist px-2.5 py-1 text-xs font-semibold text-brand-navy hover:border-brand-navy disabled:opacity-50"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Point</span>
              </button>
            </div>

            <div className="mt-2.5 space-y-2">
              {hero.trustHighlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => updateHighlight(idx, e.target.value)}
                    placeholder={`Highlight #${idx + 1}`}
                    className="w-full rounded-lg border border-border-mist px-3 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeHighlight(idx)}
                    aria-label="Remove highlight"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-mist text-text-muted hover:border-brand-red hover:text-brand-red"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hero YouTube Intro Video Manager */}
        <div className="space-y-4 rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <PlayCircle className="h-5 w-5 text-brand-red" aria-hidden="true" />
              <h2 className="text-base font-bold text-text-primary">
                Hero Introduction Video
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                updateHeroField("showIntroVideo", !hero.showIntroVideo)
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                hero.showIntroVideo
                  ? "border-brand-navy bg-brand-navy text-white"
                  : "border-border-mist bg-bg-soft text-text-muted"
              }`}
            >
              {hero.showIntroVideo ? (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Visible</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hidden</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs leading-relaxed text-text-muted">
            Paste any YouTube watch, youtu.be, or shorts URL. The server parses
            the Video ID into a privacy-enhanced{" "}
            <code>youtube-nocookie.com</code> embed automatically.
          </p>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
              YouTube Video URL
            </label>
            <input
              type="url"
              value={hero.introVideoUrl}
              onChange={(e) => updateHeroField("introVideoUrl", e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2.5 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
              Video Title (Optional)
            </label>
            <input
              type="text"
              value={hero.introVideoTitle}
              onChange={(e) =>
                updateHeroField("introVideoTitle", e.target.value)
              }
              placeholder="e.g. Academy Orientation & Study Plan"
              className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted">
              Video Caption (Optional)
            </label>
            <input
              type="text"
              value={hero.introVideoCaption}
              onChange={(e) =>
                updateHeroField("introVideoCaption", e.target.value)
              }
              placeholder="e.g. Watch how our live batches help students succeed"
              className="mt-1.5 w-full rounded-lg border border-border-mist px-3.5 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
            />
          </div>

          <div className="pt-2">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
              Saved Video Preview
            </p>
            {hero.showIntroVideo && hero.introVideoEmbedUrl ? (
              <VideoEmbedCard
                title={hero.introVideoTitle || "Hero Intro Preview"}
                platform="youtube"
                embedUrl={hero.introVideoEmbedUrl}
                thumbnailUrl={hero.introVideoThumbnail}
                roundedClass="rounded-xl"
              />
            ) : (
              <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-border-mist bg-bg-soft px-4 text-center text-xs text-text-muted">
                {!hero.showIntroVideo
                  ? "Intro video is hidden. Toggle visibility ON above to show it on the homepage."
                  : "No YouTube intro video saved yet. Paste a link above and click Save Changes."}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Dynamic Stats Section Manager (Add / Edit / Reorder / Delete / Icon Picker) */}
      <div className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-bold text-text-primary">
              Homepage Stats Section ({stats.length})
            </h2>
            <p className="mt-1 text-xs text-text-muted">
              Add, edit, reorder, or remove statistics displayed on the homepage
              metrics band. Each stat maps to a Lucide / React Icons badge.
            </p>
          </div>

          <button
            type="button"
            onClick={addStatItem}
            disabled={stats.length >= 12}
            className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg bg-brand-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-navy-hover disabled:opacity-50 sm:self-auto"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Stat Item</span>
          </button>
        </div>

        {stats.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, idx) => {
              const IconPreview = getStatIconComponent(stat.icon);
              return (
                <div
                  key={stat.id || idx}
                  className="space-y-3 rounded-xl border border-border-mist bg-bg-soft p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded bg-brand-navy px-2 py-0.5 text-[11px] font-semibold text-white">
                      <IconPreview
                        className="h-3 w-3 text-brand-red"
                        aria-hidden="true"
                      />
                      <span>Stat #{idx + 1}</span>
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveStatItem(idx, -1)}
                        aria-label="Move stat up"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-mist bg-bg-light text-text-muted hover:border-brand-navy hover:text-brand-navy disabled:opacity-40"
                      >
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === stats.length - 1}
                        onClick={() => moveStatItem(idx, 1)}
                        aria-label="Move stat down"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-mist bg-bg-light text-text-muted hover:border-brand-navy hover:text-brand-navy disabled:opacity-40"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => requestRemoveStat(idx)}
                        aria-label="Delete stat"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-mist bg-bg-light text-text-muted hover:border-brand-red hover:text-brand-red"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-text-muted">
                      Icon
                    </label>
                    <select
                      value={stat.icon || "award"}
                      onChange={(e) =>
                        updateStatField(idx, "icon", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-border-mist bg-bg-light px-2.5 py-2 text-xs font-medium text-text-primary focus:border-brand-navy focus:outline-none"
                    >
                      {STAT_ICON_OPTIONS.map((option) => (
                        <option key={option.key} value={option.key}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-text-muted">
                      Number / Value
                    </label>
                    <input
                      type="text"
                      required
                      value={stat.value}
                      onChange={(e) =>
                        updateStatField(idx, "value", e.target.value)
                      }
                      placeholder="450+"
                      className="mt-1 w-full rounded-lg border border-border-mist bg-bg-light px-3 py-2 text-sm font-bold text-brand-navy focus:border-brand-navy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-text-muted">
                      Label
                    </label>
                    <input
                      type="text"
                      required
                      value={stat.label}
                      onChange={(e) =>
                        updateStatField(idx, "label", e.target.value)
                      }
                      placeholder="Band 6.5+ Achievers"
                      className="mt-1 w-full rounded-lg border border-border-mist bg-bg-light px-3 py-2 text-sm text-text-primary focus:border-brand-navy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-text-muted">
                      Short Sublabel (Optional)
                    </label>
                    <input
                      type="text"
                      value={stat.sublabel}
                      onChange={(e) =>
                        updateStatField(idx, "sublabel", e.target.value)
                      }
                      placeholder="Verified scores"
                      className="mt-1 w-full rounded-lg border border-border-mist bg-bg-light px-3 py-2 text-xs text-text-primary focus:border-brand-navy focus:outline-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="mt-4 rounded-lg border border-dashed border-border-mist bg-bg-soft py-8 text-center text-xs text-text-muted">
            No custom stats configured. Saving an empty list restores the
            default statistics on the homepage, or click Add Stat Item above.
          </p>
        )}
      </div>

      <ConfirmModal
        open={Boolean(statToRemove)}
        title="Remove Stat Card?"
        description={`Remove "${statToRemove?.label || ""}" from the stats list? Click "Save Changes" afterwards to publish the updated strip.`}
        confirmLabel="Remove"
        onConfirm={() => {
          if (statToRemove) removeStatItem(statToRemove.index);
        }}
        onCancel={() => setStatToRemove(null)}
      />
    </form>
  );
}
