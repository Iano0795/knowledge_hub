import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { InputJsonValue } from "../../types";

export type MediaAssetUpdateInput = {
  bytes?: number | null;
  checksum?: string | null;
  durationSec?: number | null;
  height?: number | null;
  kind?: "Image" | "Video" | "Audio" | "Pdf" | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  mime?: string | null;
  storageKey?: string | null;
  url?: string | null;
  variants?: InputJsonValue;
  width?: number | null;
};
