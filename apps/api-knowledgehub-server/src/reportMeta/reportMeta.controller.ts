import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { ReportMetaService } from "./reportMeta.service";
import { ReportMetaControllerBase } from "./base/reportMeta.controller.base";

@swagger.ApiTags("reportMetas")
@common.Controller("reportMetas")
export class ReportMetaController extends ReportMetaControllerBase {
  constructor(protected readonly service: ReportMetaService) {
    super(service);
  }
}
