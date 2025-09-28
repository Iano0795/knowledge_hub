import { MediaAsset as TMediaAsset } from "../api/mediaAsset/MediaAsset";

export const MEDIAASSET_TITLE_FIELD = "checksum";

export const MediaAssetTitle = (record: TMediaAsset): string => {
  return record.checksum?.toString() || String(record.id);
};
