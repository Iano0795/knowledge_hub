import { Submission as TSubmission } from "../api/submission/Submission";

export const SUBMISSION_TITLE_FIELD = "reviewerId";

export const SubmissionTitle = (record: TSubmission): string => {
  return record.reviewerId?.toString() || String(record.id);
};
