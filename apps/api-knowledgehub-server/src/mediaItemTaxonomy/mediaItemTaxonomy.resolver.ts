import * as graphql from "@nestjs/graphql";
import { MediaItemTaxonomyResolverBase } from "./base/mediaItemTaxonomy.resolver.base";
import { MediaItemTaxonomy } from "./base/MediaItemTaxonomy";
import { MediaItemTaxonomyService } from "./mediaItemTaxonomy.service";

@graphql.Resolver(() => MediaItemTaxonomy)
export class MediaItemTaxonomyResolver extends MediaItemTaxonomyResolverBase {
  constructor(protected readonly service: MediaItemTaxonomyService) {
    super(service);
  }
}
