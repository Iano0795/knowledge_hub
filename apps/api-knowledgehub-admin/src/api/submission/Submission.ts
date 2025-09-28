import { MediaItem } from "../mediaItem/MediaItem";
import { Provider } from "../provider/Provider";

export type Submission = {
  createdAt: Date;
  id: string;
  mediaItem?: MediaItem | null;
  notes: string | null;
  providers?: Array<Provider>;
  reviewerId: string | null;
  state?: "Draft" | "Submitted" | "Approved" | "Rejected" | null;
  updatedAt: Date;
};
