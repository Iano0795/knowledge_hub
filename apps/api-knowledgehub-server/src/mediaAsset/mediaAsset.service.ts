import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { MediaAssetServiceBase } from "./base/mediaAsset.service.base";

@Injectable()
export class MediaAssetService extends MediaAssetServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
