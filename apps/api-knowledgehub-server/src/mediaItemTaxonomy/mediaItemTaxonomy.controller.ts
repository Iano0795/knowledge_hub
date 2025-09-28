import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { MediaItemTaxonomyService } from "./mediaItemTaxonomy.service";
import { MediaItemTaxonomyControllerBase } from "./base/mediaItemTaxonomy.controller.base";

@swagger.ApiTags("mediaItemTaxonomies")
@common.Controller("mediaItemTaxonomies")
export class MediaItemTaxonomyController extends MediaItemTaxonomyControllerBase {
  constructor(protected readonly service: MediaItemTaxonomyService) {
    super(service);
  }
}
