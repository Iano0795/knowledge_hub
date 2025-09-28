import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { MediaItemService } from "./mediaItem.service";
import { MediaItemControllerBase } from "./base/mediaItem.controller.base";

@swagger.ApiTags("mediaItems")
@common.Controller("mediaItems")
export class MediaItemController extends MediaItemControllerBase {
  constructor(protected readonly service: MediaItemService) {
    super(service);
  }
}
