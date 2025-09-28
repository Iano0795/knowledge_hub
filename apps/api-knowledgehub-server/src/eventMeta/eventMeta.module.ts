import { Module } from "@nestjs/common";
import { EventMetaModuleBase } from "./base/eventMeta.module.base";
import { EventMetaService } from "./eventMeta.service";
import { EventMetaController } from "./eventMeta.controller";
import { EventMetaResolver } from "./eventMeta.resolver";

@Module({
  imports: [EventMetaModuleBase],
  controllers: [EventMetaController],
  providers: [EventMetaService, EventMetaResolver],
  exports: [EventMetaService],
})
export class EventMetaModule {}
