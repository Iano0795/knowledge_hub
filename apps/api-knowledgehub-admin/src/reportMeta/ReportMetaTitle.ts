import { ReportMeta as TReportMeta } from "../api/reportMeta/ReportMeta";

export const REPORTMETA_TITLE_FIELD = "id";

export const ReportMetaTitle = (record: TReportMeta): string => {
  return record.id?.toString() || String(record.id);
};
