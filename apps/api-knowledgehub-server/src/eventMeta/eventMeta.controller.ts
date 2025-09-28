import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { EventMetaService } from "./eventMeta.service";
import { EventMetaControllerBase } from "./base/eventMeta.controller.base";

@swagger.ApiTags("eventMetas")
@common.Controller("eventMetas")
export class EventMetaController extends EventMetaControllerBase {
  constructor(protected readonly service: EventMetaService) {
    super(service);
  }
}
