import { EventMetaWhereInput } from "./EventMetaWhereInput";
import { EventMetaOrderByInput } from "./EventMetaOrderByInput";

export type EventMetaFindManyArgs = {
  where?: EventMetaWhereInput;
  orderBy?: Array<EventMetaOrderByInput>;
  skip?: number;
  take?: number;
};
