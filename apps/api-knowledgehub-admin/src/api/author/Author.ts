import { MediaItem } from "../mediaItem/MediaItem";

export type Author = {
  avatarUrl: string | null;
  createdAt: Date;
  email: string | null;
  id: string;
  mediaItem?: MediaItem | null;
  mediaItems?: Array<MediaItem>;
  name: string | null;
  org: string | null;
  updatedAt: Date;
};
