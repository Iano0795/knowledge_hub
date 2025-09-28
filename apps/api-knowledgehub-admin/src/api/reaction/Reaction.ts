import { MediaItem } from "../mediaItem/MediaItem";

export type Reaction = {
  createdAt: Date;
  id: string;
  kind?: "Like" | "Save" | "Bookmark" | null;
  mediaItem?: MediaItem | null;
  updatedAt: Date;
  userId: string | null;
};
