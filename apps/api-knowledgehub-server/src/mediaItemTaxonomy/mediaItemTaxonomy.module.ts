import { Module } from "@nestjs/common";
import { MediaItemTaxonomyModuleBase } from "./base/mediaItemTaxonomy.module.base";
import { MediaItemTaxonomyService } from "./mediaItemTaxonomy.service";
import { MediaItemTaxonomyController } from "./mediaItemTaxonomy.controller";
import { MediaItemTaxonomyResolver } from "./mediaItemTaxonomy.resolver";

@Module({
  imports: [MediaItemTaxonomyModuleBase],
  controllers: [MediaItemTaxonomyController],
  providers: [MediaItemTaxonomyService, MediaItemTaxonomyResolver],
  exports: [MediaItemTaxonomyService],
})
export class MediaItemTaxonomyModule {}
