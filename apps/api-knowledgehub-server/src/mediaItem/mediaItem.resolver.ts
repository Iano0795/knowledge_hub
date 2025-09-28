import * as graphql from "@nestjs/graphql";
import { MediaItemResolverBase } from "./base/mediaItem.resolver.base";
import { MediaItem } from "./base/MediaItem";
import { MediaItemService } from "./mediaItem.service";

@graphql.Resolver(() => MediaItem)
export class MediaItemResolver extends MediaItemResolverBase {
  constructor(protected readonly service: MediaItemService) {
    super(service);
  }
}
