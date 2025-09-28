import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { MediaItemServiceBase } from "./base/mediaItem.service.base";

@Injectable()
export class MediaItemService extends MediaItemServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
