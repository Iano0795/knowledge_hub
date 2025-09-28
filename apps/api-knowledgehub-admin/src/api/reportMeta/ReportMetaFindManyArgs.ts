import { ReportMetaWhereInput } from "./ReportMetaWhereInput";
import { ReportMetaOrderByInput } from "./ReportMetaOrderByInput";

export type ReportMetaFindManyArgs = {
  where?: ReportMetaWhereInput;
  orderBy?: Array<ReportMetaOrderByInput>;
  skip?: number;
  take?: number;
};
