import { Module } from "@nestjs/common";
import { MediaItemModuleBase } from "./base/mediaItem.module.base";
import { MediaItemService } from "./mediaItem.service";
import { MediaItemController } from "./mediaItem.controller";
import { MediaItemResolver } from "./mediaItem.resolver";

@Module({
  imports: [MediaItemModuleBase],
  controllers: [MediaItemController],
  providers: [MediaItemService, MediaItemResolver],
  exports: [MediaItemService],
})
export class MediaItemModule {}
