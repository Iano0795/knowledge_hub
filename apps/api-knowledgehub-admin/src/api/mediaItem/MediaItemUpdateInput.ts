import { AuthorWhereUniqueInput } from "../author/AuthorWhereUniqueInput";
import { AuthorUpdateManyWithoutMediaItemsInput } from "./AuthorUpdateManyWithoutMediaItemsInput";
import { InputJsonValue } from "../../types";
import { CommentUpdateManyWithoutMediaItemsInput } from "./CommentUpdateManyWithoutMediaItemsInput";
import { EventMetaUpdateManyWithoutMediaItemsInput } from "./EventMetaUpdateManyWithoutMediaItemsInput";
import { MediaAssetUpdateManyWithoutMediaItemsInput } from "./MediaAssetUpdateManyWithoutMediaItemsInput";
import { MediaItemTaxonomyUpdateManyWithoutMediaItemsInput } from "./MediaItemTaxonomyUpdateManyWithoutMediaItemsInput";
import { PodcastMetaUpdateManyWithoutMediaItemsInput } from "./PodcastMetaUpdateManyWithoutMediaItemsInput";
import { ProviderWhereUniqueInput } from "../provider/ProviderWhereUniqueInput";
import { ProviderUpdateManyWithoutMediaItemsInput } from "./ProviderUpdateManyWithoutMediaItemsInput";
import { ReactionUpdateManyWithoutMediaItemsInput } from "./ReactionUpdateManyWithoutMediaItemsInput";
import { ReportMetaUpdateManyWithoutMediaItemsInput } from "./ReportMetaUpdateManyWithoutMediaItemsInput";
import { SubmissionUpdateManyWithoutMediaItemsInput } from "./SubmissionUpdateManyWithoutMediaItemsInput";

export type MediaItemUpdateInput = {
  author?: AuthorWhereUniqueInput | null;
  authors?: AuthorUpdateManyWithoutMediaItemsInput;
  body?: InputJsonValue;
  comments?: CommentUpdateManyWithoutMediaItemsInput;
  eventMetas?: EventMetaUpdateManyWithoutMediaItemsInput;
  language?: string | null;
  mediaAssets?: MediaAssetUpdateManyWithoutMediaItemsInput;
  mediaItemTaxonomies?: MediaItemTaxonomyUpdateManyWithoutMediaItemsInput;
  podcastMetas?: PodcastMetaUpdateManyWithoutMediaItemsInput;
  provider?: ProviderWhereUniqueInput | null;
  providers?: ProviderUpdateManyWithoutMediaItemsInput;
  publishedAt?: Date | null;
  reactions?: ReactionUpdateManyWithoutMediaItemsInput;
  reportMetas?: ReportMetaUpdateManyWithoutMediaItemsInput;
  slug?: string | null;
  status?: "Draft" | "InReview" | "Published" | "Archived" | null;
  submissions?: SubmissionUpdateManyWithoutMediaItemsInput;
  summary?: string | null;
  title?: string | null;
  typeField?:
    | "News"
    | "Blog"
    | "Video"
    | "Podcast"
    | "Event"
    | "Report"
    | "Toolkit"
    | "Infographic"
    | "CaseStudy"
    | "Tool"
    | "Announcement"
    | null;
  visibility?: "Public" | "Private" | null;
};
