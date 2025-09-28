import { Module } from "@nestjs/common";
import { ReportMetaModuleBase } from "./base/reportMeta.module.base";
import { ReportMetaService } from "./reportMeta.service";
import { ReportMetaController } from "./reportMeta.controller";
import { ReportMetaResolver } from "./reportMeta.resolver";

@Module({
  imports: [ReportMetaModuleBase],
  controllers: [ReportMetaController],
  providers: [ReportMetaService, ReportMetaResolver],
  exports: [ReportMetaService],
})
export class ReportMetaModule {}
