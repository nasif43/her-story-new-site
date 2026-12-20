/**
 * Project Ladyland page mode configuration.
 *
 * Flip `SHOW_UPCOMING_PERFORMANCES` to `true` when future performances are
 * announced to restore:
 *  - Global Header `Tickets` CTA
 *  - Home page (`OngoingProgramme`) upcoming show dates & ticket buttons
 *  - `/ladyland` Upcoming Performances ticket card, repeated ticket CTAs,
 *    and the Performance Information section (arrival, refunds, queries).
 */
export const LADYLAND_CONFIG = {
  SHOW_UPCOMING_PERFORMANCES: false,
  /**
   * Optional YouTube embed URL for the Imagining Ladyland DU students video.
   * When populated (e.g. "https://www.youtube.com/embed/<VIDEO_ID>"), the
   * Imagining Ladyland section renders the YouTube player instead of the
   * compressed self-hosted MP4 fallback.
   */
  IMAGINING_LADYLAND_YOUTUBE_EMBED_URL: '' as string,
  IMAGINING_LADYLAND_VIDEO_SRC: '/videos/imagining-ladyland-du.mp4',
  IMAGINING_LADYLAND_POSTER_SRC: '/videos/imagining-ladyland-du-poster.jpg',
} as const;
