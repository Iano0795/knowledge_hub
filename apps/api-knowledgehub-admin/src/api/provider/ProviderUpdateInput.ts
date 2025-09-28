import { MediaItemWhereUniqueInput } from "../mediaItem/MediaItemWhereUniqueInput";
import { MediaItemUpdateManyWithoutProvidersInput } from "./MediaItemUpdateManyWithoutProvidersInput";
import { SubmissionWhereUniqueInput } from "../submission/SubmissionWhereUniqueInput";

export type ProviderUpdateInput = {
  contactEmail?: string | null;
  mediaItem?: MediaItemWhereUniqueInput | null;
  mediaItems?: MediaItemUpdateManyWithoutProvidersInput;
  name?: string | null;
  submission?: SubmissionWhereUniqueInput | null;
  verified?: boolean | null;
};
