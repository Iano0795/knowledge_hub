import * as graphql from "@nestjs/graphql";
import { PodcastMetaResolverBase } from "./base/podcastMeta.resolver.base";
import { PodcastMeta } from "./base/PodcastMeta";
import { PodcastMetaService } from "./podcastMeta.service";

@graphql.Resolver(() => PodcastMeta)
export class PodcastMetaResolver extends PodcastMetaResolverBase {
  constructor(protected readonly service: PodcastMetaService) {
    super(service);
  }
}
