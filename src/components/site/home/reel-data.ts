import { BRAND } from "@/lib/brand";

/**
 * The business's own Instagram reels, listed per brand in src/lib/brands. Files are short muted
 * cuts; every card links to the original post.
 */
export const REELS = BRAND.reels.map((r) => ({
  ...r,
  video: BRAND.reelFiles.video.replace("<id>", r.id),
  poster: BRAND.reelFiles.poster.replace("<id>", r.id),
}));
export type Reel = (typeof REELS)[number];
