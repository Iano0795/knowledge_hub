import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { MediaItemTaxonomyServiceBase } from "./base/mediaItemTaxonomy.service.base";

@Injectable()
export class MediaItemTaxonomyService extends MediaItemTaxonomyServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
