import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { PodcastMetaServiceBase } from "./base/podcastMeta.service.base";

@Injectable()
export class PodcastMetaService extends PodcastMetaServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
