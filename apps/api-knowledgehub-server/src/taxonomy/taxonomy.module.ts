import { Module } from "@nestjs/common";
import { TaxonomyModuleBase } from "./base/taxonomy.module.base";
import { TaxonomyService } from "./taxonomy.service";
import { TaxonomyController } from "./taxonomy.controller";
import { TaxonomyResolver } from "./taxonomy.resolver";

@Module({
  imports: [TaxonomyModuleBase],
  controllers: [TaxonomyController],
  providers: [TaxonomyService, TaxonomyResolver],
  exports: [TaxonomyService],
})
export class TaxonomyModule {}
