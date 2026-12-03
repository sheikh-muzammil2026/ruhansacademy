"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Save,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { FaYoutube } from "react-icons/fa";
import siteConfig from "@/config/siteConfig";
import { adminRequest } from "@/lib/adminApi";
import VideoEmbedCard from "@/components/common/VideoEmbedCard";

export default function HeroStatsManager({ initialSettings }) {
  const router = useRouter();
  const initialHero = {
    ...siteConfig.defaults.hero,
    ...(initialSettings?.hero || {}),
  };
  const initialStats =
    Array.isArray(initialSettings?.stats) && initialSettings.stats.length === 4
      ? initialSettings.stats
      : siteConfig.defaults.stats;

  const [hero, setHero] = useState({
    badgeText: initialHero.badgeText || "",
    heading: initialHero.heading || "",
    subheading: initialHero.subheading || "",
    instructorName: initialHero.instructorName || siteConfig.instructor.name,
    instructorRole: initialHero.instructorRole || siteConfig.instructor.role,
    primaryCtaLabel: initialHero.primaryCtaLabel || "Watch Free Classes",
    primaryCtaHref: initialHero.primaryCtaHref || "#courses",
    secondaryCtaLabel: initialHero.secondaryCtaLabel || "Enroll via WhatsApp",
    secondaryCtaHref:
      initialHero.secondaryCtaHref || siteConfig.contact.whatsappHref,
    trustHighlights:
      Array.isArray(initialHero.trustHighlights) &&
      initialHero.trustHighlights.length > 0
        ? initialHero.trustHighlights
        : siteConfig.defaults.hero.trustHighlights,
    introVideoUrl: initialHero.introVideoUrl || "",
    introVideoEmbedUrl: initialHero.introVideoEmbedUrl || "",
    introVideoThumbnail: initialHero.introVideoThumbnail || "",
  });

  const [stats, setStats] = useState(
    initialStats.map((item, idx) => ({
      value: item.value || "",
      label: item.label || "",
      sublabel: item.sublabel || "",
      order: item.order || idx + 1,
    }))
  );

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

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

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setFeedback({ type: "", message: "" });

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
          },
          stats: stats.map((s, idx) => ({
            value: s.value.trim(),
            label: s.label.trim(),
            sublabel: s.sublabel.trim(),
            order: idx + 1,
          })),
        },
      });

      const updated = response?.data;
      if (updated?.hero) {
        setHero((prev) => ({
          ...prev,
          ...updated.hero,
          trustHighlights:
            updated.hero.trustHighlights?.length > 0
              ? updated.hero.trustHighlights
              : prev.trustHighlights,
        }));
      }

      setFeedback({
        type: "success",
        message: "Hero and Stats settings saved and published to the homepage.",
      });
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err?.message || "Failed to save Hero & Stats settings.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Hero &amp; Stats Settings
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Update the homepage intro copy, Mehedi Alam Ruhan&apos;s YouTube intro
            video, CTA buttons, and the 4 metrics strip.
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

        {/* Hero YouTube Intro Video Card */}
        <div className="space-y-4 rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center gap-2">
            <FaYoutube className="h-5 w-5 text-brand-red" aria-hidden="true" />
            <h2 className="text-base font-bold text-text-primary">
              Academy Intro Video (YouTube)
            </h2>
          </div>

          <p className="text-xs leading-relaxed text-text-muted">
            Paste any YouTube watch, youtu.be, or shorts URL. The backend validates
            and generates the embed URL and thumbnail automatically. Leave empty to
            show the branded academy placeholder.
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

          <div className="pt-2">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
              Saved Video Preview
            </p>
            {hero.introVideoEmbedUrl ? (
              <VideoEmbedCard
                title="Hero Intro Preview"
                platform="youtube"
                embedUrl={hero.introVideoEmbedUrl}
                thumbnailUrl={hero.introVideoThumbnail}
                roundedClass="rounded-xl"
              />
            ) : (
              <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-border-mist bg-bg-soft px-4 text-center text-xs text-text-muted">
                No YouTube intro video saved yet. Paste a link above and click Save
                Changes.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4 Academy Stats Strip */}
      <div className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs">
        <h2 className="text-base font-bold text-text-primary">
          Homepage Stats Strip (4 Metrics)
        </h2>
        <p className="mt-1 text-xs text-text-muted">
          Displayed inside the Midnight Navy &amp; Crimson metrics band on the
          homepage.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="space-y-3 rounded-xl border border-border-mist bg-bg-soft p-4"
            >
              <span className="inline-block rounded bg-brand-navy px-2 py-0.5 text-[11px] font-semibold text-white">
                Metric #{idx + 1}
              </span>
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
                  placeholder="Verified IELTS scores"
                  className="mt-1 w-full rounded-lg border border-border-mist bg-bg-light px-3 py-2 text-xs text-text-primary focus:border-brand-navy focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
