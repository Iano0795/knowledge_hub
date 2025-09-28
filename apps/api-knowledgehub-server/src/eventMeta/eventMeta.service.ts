import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { EventMetaServiceBase } from "./base/eventMeta.service.base";

@Injectable()
export class EventMetaService extends EventMetaServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
