import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";

export type EventMetaUpdateInput = {
  endAt?: Date | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  regUrl?: string | null;
  startAt?: Date | null;
  venue?: string | null;
};
