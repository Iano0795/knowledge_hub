import { AuthorWhereUniqueInput } from "../author/AuthorWhereUniqueInput";
import { AuthorListRelationFilter } from "../author/AuthorListRelationFilter";
import { JsonFilter } from "../../util/JsonFilter";
import { CommentListRelationFilter } from "../comment/CommentListRelationFilter";
import { EventMetaListRelationFilter } from "../eventMeta/EventMetaListRelationFilter";
import { StringFilter } from "../../util/StringFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { MediaAssetListRelationFilter } from "../mediaAsset/MediaAssetListRelationFilter";
import { MediaItemTaxonomyListRelationFilter } from "../mediaItemTaxonomy/MediaItemTaxonomyListRelationFilter";
import { PodcastMetaListRelationFilter } from "../podcastMeta/PodcastMetaListRelationFilter";
import { ProviderWhereUniqueInput } from "../provider/ProviderWhereUniqueInput";
import { ProviderListRelationFilter } from "../provider/ProviderListRelationFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { ReactionListRelationFilter } from "../reaction/ReactionListRelationFilter";
import { ReportMetaListRelationFilter } from "../reportMeta/ReportMetaListRelationFilter";
import { SubmissionListRelationFilter } from "../submission/SubmissionListRelationFilter";

export type MediaItemWhereInput = {
  author?: AuthorWhereUniqueInput;
  authors?: AuthorListRelationFilter;
  body?: JsonFilter;
  comments?: CommentListRelationFilter;
  eventMetas?: EventMetaListRelationFilter;
  id?: StringFilter;
  language?: StringNullableFilter;
  mediaAssets?: MediaAssetListRelationFilter;
  mediaItemTaxonomies?: MediaItemTaxonomyListRelationFilter;
  podcastMetas?: PodcastMetaListRelationFilter;
  provider?: ProviderWhereUniqueInput;
  providers?: ProviderListRelationFilter;
  publishedAt?: DateTimeNullableFilter;
  reactions?: ReactionListRelationFilter;
  reportMetas?: ReportMetaListRelationFilter;
  slug?: StringNullableFilter;
  status?: "Draft" | "InReview" | "Published" | "Archived";
  submissions?: SubmissionListRelationFilter;
  summary?: StringNullableFilter;
  title?: StringNullableFilter;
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
    | "Announcement";
  visibility?: "Public" | "Private";
};
