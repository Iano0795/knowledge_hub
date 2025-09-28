import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { ProviderCreateNestedManyWithoutSubmissionsInput } from "./ProviderCreateNestedManyWithoutSubmissionsInput";

export type SubmissionCreateInput = {
  mediaItem?: MediaItemWhereUniqueInput | null;
  notes?: string | null;
  providers?: ProviderCreateNestedManyWithoutSubmissionsInput;
  reviewerId?: string | null;
  state?: "Draft" | "Submitted" | "Approved" | "Rejected" | null;
};
