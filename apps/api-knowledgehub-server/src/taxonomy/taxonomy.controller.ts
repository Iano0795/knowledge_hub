import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { TaxonomyService } from "./taxonomy.service";
import { TaxonomyControllerBase } from "./base/taxonomy.controller.base";

@swagger.ApiTags("taxonomies")
@common.Controller("taxonomies")
export class TaxonomyController extends TaxonomyControllerBase {
  constructor(protected readonly service: TaxonomyService) {
    super(service);
  }
}
