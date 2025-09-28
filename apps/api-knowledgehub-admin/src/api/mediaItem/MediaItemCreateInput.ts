import { AuthorWhereUniqueInput } from "../author/AuthorWhereUniqueInput";
import { AuthorCreateNestedManyWithoutMediaItemsInput } from "./AuthorCreateNestedManyWithoutMediaItemsInput";
import { InputJsonValue } from "../../types";
import { CommentCreateNestedManyWithoutMediaItemsInput } from "./CommentCreateNestedManyWithoutMediaItemsInput";
import { EventMetaCreateNestedManyWithoutMediaItemsInput } from "./EventMetaCreateNestedManyWithoutMediaItemsInput";
import { MediaAssetCreateNestedManyWithoutMediaItemsInput } from "./MediaAssetCreateNestedManyWithoutMediaItemsInput";
import { MediaItemTaxonomyCreateNestedManyWithoutMediaItemsInput } from "./MediaItemTaxonomyCreateNestedManyWithoutMediaItemsInput";
import { PodcastMetaCreateNestedManyWithoutMediaItemsInput } from "./PodcastMetaCreateNestedManyWithoutMediaItemsInput";
import { ProviderWhereUniqueInput } from "../provider/ProviderWhereUniqueInput";
import { ProviderCreateNestedManyWithoutMediaItemsInput } from "./ProviderCreateNestedManyWithoutMediaItemsInput";
import { ReactionCreateNestedManyWithoutMediaItemsInput } from "./ReactionCreateNestedManyWithoutMediaItemsInput";
import { ReportMetaCreateNestedManyWithoutMediaItemsInput } from "./ReportMetaCreateNestedManyWithoutMediaItemsInput";
import { SubmissionCreateNestedManyWithoutMediaItemsInput } from "./SubmissionCreateNestedManyWithoutMediaItemsInput";

export type MediaItemCreateInput = {
  author?: AuthorWhereUniqueInput | null;
  authors?: AuthorCreateNestedManyWithoutMediaItemsInput;
  body?: InputJsonValue;
  comments?: CommentCreateNestedManyWithoutMediaItemsInput;
  eventMetas?: EventMetaCreateNestedManyWithoutMediaItemsInput;
  language?: string | null;
  mediaAssets?: MediaAssetCreateNestedManyWithoutMediaItemsInput;
  mediaItemTaxonomies?: MediaItemTaxonomyCreateNestedManyWithoutMediaItemsInput;
  podcastMetas?: PodcastMetaCreateNestedManyWithoutMediaItemsInput;
  provider?: ProviderWhereUniqueInput | null;
  providers?: ProviderCreateNestedManyWithoutMediaItemsInput;
  publishedAt?: Date | null;
  reactions?: ReactionCreateNestedManyWithoutMediaItemsInput;
  reportMetas?: ReportMetaCreateNestedManyWithoutMediaItemsInput;
  slug?: string | null;
  status?: "Draft" | "InReview" | "Published" | "Archived" | null;
  submissions?: SubmissionCreateNestedManyWithoutMediaItemsInput;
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
