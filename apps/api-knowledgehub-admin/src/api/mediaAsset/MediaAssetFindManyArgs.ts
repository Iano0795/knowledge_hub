import { MediaAssetWhereInput } from "./MediaAssetWhereInput";
import { MediaAssetOrderByInput } from "./MediaAssetOrderByInput";

export type MediaAssetFindManyArgs = {
  where?: MediaAssetWhereInput;
  orderBy?: Array<MediaAssetOrderByInput>;
  skip?: number;
  take?: number;
};
