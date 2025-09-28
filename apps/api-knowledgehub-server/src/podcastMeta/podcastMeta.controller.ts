import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { PodcastMetaService } from "./podcastMeta.service";
import { PodcastMetaControllerBase } from "./base/podcastMeta.controller.base";

@swagger.ApiTags("podcastMetas")
@common.Controller("podcastMetas")
export class PodcastMetaController extends PodcastMetaControllerBase {
  constructor(protected readonly service: PodcastMetaService) {
    super(service);
  }
}
