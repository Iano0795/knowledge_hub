import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { ReportMetaServiceBase } from "./base/reportMeta.service.base";

@Injectable()
export class ReportMetaService extends ReportMetaServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
