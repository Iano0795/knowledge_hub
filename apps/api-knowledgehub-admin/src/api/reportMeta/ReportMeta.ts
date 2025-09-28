import { MediaItem } from "../mediaItem/MediaItem";

export type ReportMeta = {
  createdAt: Date;
  fileSizeMb: number | null;
  id: string;
  mediaItem?: MediaItem | null;
  pages: number | null;
  updatedAt: Date;
};
