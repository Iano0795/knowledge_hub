import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { MediaAssetService } from "./mediaAsset.service";
import { MediaAssetControllerBase } from "./base/mediaAsset.controller.base";

@swagger.ApiTags("mediaAssets")
@common.Controller("mediaAssets")
export class MediaAssetController extends MediaAssetControllerBase {
  constructor(protected readonly service: MediaAssetService) {
    super(service);
  }
}
