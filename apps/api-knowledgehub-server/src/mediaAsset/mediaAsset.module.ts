import { Module } from "@nestjs/common";
import { MediaAssetModuleBase } from "./base/mediaAsset.module.base";
import { MediaAssetService } from "./mediaAsset.service";
import { MediaAssetController } from "./mediaAsset.controller";
import { MediaAssetResolver } from "./mediaAsset.resolver";

@Module({
  imports: [MediaAssetModuleBase],
  controllers: [MediaAssetController],
  providers: [MediaAssetService, MediaAssetResolver],
  exports: [MediaAssetService],
})
export class MediaAssetModule {}
