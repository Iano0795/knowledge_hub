import { MediaItem } from "../mediaItem/MediaItem";
import { JsonValue } from "type-fest";

export type MediaAsset = {
  bytes: number | null;
  checksum: string | null;
  createdAt: Date;
  durationSec: number | null;
  height: number | null;
  id: string;
  kind?: "Image" | "Video" | "Audio" | "Pdf" | null;
  mediaItem?: MediaItem | null;
  mime: string | null;
  storageKey: string | null;
  updatedAt: Date;
  url: string | null;
  variants: JsonValue;
  width: number | null;
};
