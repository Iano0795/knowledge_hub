import { Author } from "../author/Author";
import { JsonValue } from "type-fest";
import { Comment } from "../comment/Comment";
import { EventMeta } from "../eventMeta/EventMeta";
import { MediaAsset } from "../mediaAsset/MediaAsset";
import { MediaItemTaxonomy } from "../mediaItemTaxonomy/MediaItemTaxonomy";
import { PodcastMeta } from "../podcastMeta/PodcastMeta";
import { Provider } from "../provider/Provider";
import { Reaction } from "../reaction/Reaction";
import { ReportMeta } from "../reportMeta/ReportMeta";
import { Submission } from "../submission/Submission";

export type MediaItem = {
  author?: Author | null;
  authors?: Array<Author>;
  body: JsonValue;
  comments?: Array<Comment>;
  createdAt: Date;
  eventMetas?: Array<EventMeta>;
  id: string;
  language: string | null;
  mediaAssets?: Array<MediaAsset>;
  mediaItemTaxonomies?: Array<MediaItemTaxonomy>;
  podcastMetas?: Array<PodcastMeta>;
  provider?: Provider | null;
  providers?: Array<Provider>;
  publishedAt: Date | null;
  reactions?: Array<Reaction>;
  reportMetas?: Array<ReportMeta>;
  slug: string | null;
  status?: "Draft" | "InReview" | "Published" | "Archived" | null;
  submissions?: Array<Submission>;
  summary: string | null;
  title: string | null;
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
  updatedAt: Date;
  visibility?: "Public" | "Private" | null;
};
