import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { MediaItemCreateNestedManyWithoutProvidersInput } from "./MediaItemCreateNestedManyWithoutProvidersInput";
import { SubmissionWhereUniqueInput } from "../submission/SubmissionWhereUniqueInput";

export type ProviderCreateInput = {
  contactEmail?: string | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  mediaItems?: MediaItemCreateNestedManyWithoutProvidersInput;
  name?: string | null;
  submission?: SubmissionWhereUniqueInput | null;
  verified?: boolean | null;
};
