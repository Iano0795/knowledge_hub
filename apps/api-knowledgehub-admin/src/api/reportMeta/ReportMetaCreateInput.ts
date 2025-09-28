import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type ReportMetaCreateInput = {
  fileSizeMb?: number | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  pages?: number | null;
};
