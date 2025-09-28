import { MediaItem } from "../mediaItem/MediaItem";

export type Comment = {
  body: string | null;
  createdAt: Date;
  id: string;
  mediaItem?: MediaItem | null;
  parentId: string | null;
  status?: "Visible" | "Hidden" | "Flagged" | null;
  updatedAt: Date;
  userId: string | null;
};
