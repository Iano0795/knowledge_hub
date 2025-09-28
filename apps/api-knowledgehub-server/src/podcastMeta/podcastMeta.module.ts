import { Module } from "@nestjs/common";
import { PodcastMetaModuleBase } from "./base/podcastMeta.module.base";
import { PodcastMetaService } from "./podcastMeta.service";
import { PodcastMetaController } from "./podcastMeta.controller";
import { PodcastMetaResolver } from "./podcastMeta.resolver";

@Module({
  imports: [PodcastMetaModuleBase],
  controllers: [PodcastMetaController],
  providers: [PodcastMetaService, PodcastMetaResolver],
  exports: [PodcastMetaService],
})
export class PodcastMetaModule {}
