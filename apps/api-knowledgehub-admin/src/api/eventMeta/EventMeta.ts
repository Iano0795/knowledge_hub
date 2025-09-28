import { MediaItem } from "../mediaItem/MediaItem";

export type EventMeta = {
  createdAt: Date;
  endAt: Date | null;
  id: string;
  mediaItem?: MediaItem | null;
  regUrl: string | null;
  startAt: Date | null;
  updatedAt: Date;
  venue: string | null;
};
