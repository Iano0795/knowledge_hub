import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { ProviderUpdateManyWithoutSubmissionsInput } from "./ProviderUpdateManyWithoutSubmissionsInput";

export type SubmissionUpdateInput = {
  mediaItem?: MediaItemWhereUniqueInput | null;
  notes?: string | null;
  providers?: ProviderUpdateManyWithoutSubmissionsInput;
  reviewerId?: string | null;
  state?: "Draft" | "Submitted" | "Approved" | "Rejected" | null;
};
