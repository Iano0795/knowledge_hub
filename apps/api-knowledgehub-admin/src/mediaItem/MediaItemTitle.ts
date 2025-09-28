import { MediaItem as TMediaItem } from "../api/mediaItem/MediaItem";

export const MEDIAITEM_TITLE_FIELD = "title";

export const MediaItemTitle = (record: TMediaItem): string => {
  return record.title?.toString() || String(record.id);
};
