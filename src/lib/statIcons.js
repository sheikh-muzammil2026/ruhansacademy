import {
  Award,
  Users,
  Video,
  GraduationCap,
  BookOpen,
  Trophy,
  Star,
  Clock,
  CheckCircle2,
  Globe,
  TrendingUp,
  Target,
  Sparkles,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import { FaYoutube } from "react-icons/fa";

export const STAT_ICON_MAP = {
  award: { label: "Award", Icon: Award },
  users: { label: "Students / Users", Icon: Users },
  video: { label: "Video Lessons", Icon: Video },
  graduationCap: { label: "Graduation / Batches", Icon: GraduationCap },
  bookOpen: { label: "Courses / Books", Icon: BookOpen },
  trophy: { label: "Trophy / Top Scores", Icon: Trophy },
  star: { label: "Star Rating", Icon: Star },
  clock: { label: "Hours / Live Time", Icon: Clock },
  checkCircle: { label: "Verified Results", Icon: CheckCircle2 },
  globe: { label: "Global Reach", Icon: Globe },
  trendingUp: { label: "Growth / Progress", Icon: TrendingUp },
  target: { label: "Target Score", Icon: Target },
  sparkles: { label: "Highlights", Icon: Sparkles },
  calendar: { label: "Sessions / Schedule", Icon: Calendar },
  shieldCheck: { label: "Trusted / Certified", Icon: ShieldCheck },
  youtube: { label: "YouTube Channel", Icon: FaYoutube },
};

export const STAT_ICON_OPTIONS = Object.entries(STAT_ICON_MAP).map(
  ([key, entry]) => ({
    key,
    label: entry.label,
    Icon: entry.Icon,
  })
);

export function getStatIconComponent(iconKey) {
  return STAT_ICON_MAP[iconKey]?.Icon || Award;
}
