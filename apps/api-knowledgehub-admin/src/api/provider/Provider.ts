import { MediaItem } from "../mediaItem/MediaItem";
import { Submission } from "../submission/Submission";

export type Provider = {
  contactEmail: string | null;
  createdAt: Date;
  id: string;
  mediaItem?: MediaItem | null;
  mediaItems?: Array<MediaItem>;
  name: string | null;
  submission?: Submission | null;
  updatedAt: Date;
  verified: boolean | null;
};
