import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { TaxonomyServiceBase } from "./base/taxonomy.service.base";

@Injectable()
export class TaxonomyService extends TaxonomyServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
