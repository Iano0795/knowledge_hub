import * as graphql from "@nestjs/graphql";
import { MediaAssetResolverBase } from "./base/mediaAsset.resolver.base";
import { MediaAsset } from "./base/MediaAsset";
import { MediaAssetService } from "./mediaAsset.service";

@graphql.Resolver(() => MediaAsset)
export class MediaAssetResolver extends MediaAssetResolverBase {
  constructor(protected readonly service: MediaAssetService) {
    super(service);
  }
}
