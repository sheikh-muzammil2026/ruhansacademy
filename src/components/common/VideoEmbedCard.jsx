"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { FaYoutube, FaFacebookF } from "react-icons/fa";

function buildAutoplayEmbedUrl(embedUrl, platform) {
  if (!embedUrl) return "";
  const separator = embedUrl.includes("?") ? "&" : "?";
  if (platform === "youtube") {
    return `${embedUrl}${separator}autoplay=1`;
  }
  if (platform === "facebook") {
    return `${embedUrl}${separator}autoplay=true`;
  }
  return embedUrl;
}

export default function VideoEmbedCard({
  title,
  platform = "youtube",
  embedUrl,
  thumbnailUrl = "",
  durationLabel = "",
  roundedClass = "rounded-xl",
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  const isYouTube = platform === "youtube";
  const iframeSrc = buildAutoplayEmbedUrl(embedUrl, platform);

  if (isPlaying && iframeSrc) {
    return (
      <div
        className={`relative aspect-video w-full overflow-hidden bg-brand-navy ${roundedClass}`}
      >
        <iframe
          src={iframeSrc}
          title={title || "Academy video lesson"}
          className="h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Play video: ${title || "Academy video"}`}
      className={`group relative block aspect-video w-full overflow-hidden bg-brand-navy text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red ${roundedClass}`}
    >
      {thumbnailUrl ? (
        // Native img avoids Next/Image domain mismatch for arbitrary video poster URLs
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={thumbnailUrl}
          alt={title || "Video preview"}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-brand-navy via-brand-navy-hover to-brand-navy px-6 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white">
            {isYouTube ? (
              <FaYoutube className="h-6 w-6 text-brand-red" aria-hidden="true" />
            ) : (
              <FaFacebookF className="h-5 w-5 text-white" aria-hidden="true" />
            )}
          </span>
          <span className="mt-3 line-clamp-2 text-xs font-medium text-white/80">
            {isYouTube ? "YouTube Class Video" : "Facebook Class Video"}
          </span>
        </div>
      )}

      {/* Subtle dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/25 to-transparent transition-opacity group-hover:opacity-90" />

      {/* Center play trigger */}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white shadow-lg ring-4 ring-white/20 transition-transform duration-200 group-hover:scale-110 group-hover:bg-brand-red-hover">
          <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
        </span>
      </span>

      {/* Top-left platform badge */}
      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-brand-navy/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
        {isYouTube ? (
          <FaYoutube className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
        ) : (
          <FaFacebookF className="h-3 w-3 text-white" aria-hidden="true" />
        )}
        <span>{isYouTube ? "YouTube" : "Facebook"}</span>
      </span>

      {/* Bottom-right duration badge */}
      {durationLabel && (
        <span className="absolute bottom-3 right-3 rounded-md bg-brand-navy/90 px-2 py-0.5 text-[11px] font-medium text-white">
          {durationLabel}
        </span>
      )}
    </button>
  );
}
