import { MediaItemWhereInput } from "./MediaItemWhereInput";
import { MediaItemOrderByInput } from "./MediaItemOrderByInput";

export type MediaItemFindManyArgs = {
  where?: MediaItemWhereInput;
  orderBy?: Array<MediaItemOrderByInput>;
  skip?: number;
  take?: number;
};
