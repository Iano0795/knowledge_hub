import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type ReportMetaUpdateInput = {
  fileSizeMb?: number | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  pages?: number | null;
};
