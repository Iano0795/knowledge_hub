import * as graphql from "@nestjs/graphql";
import { ReportMetaResolverBase } from "./base/reportMeta.resolver.base";
import { ReportMeta } from "./base/ReportMeta";
import { ReportMetaService } from "./reportMeta.service";

@graphql.Resolver(() => ReportMeta)
export class ReportMetaResolver extends ReportMetaResolverBase {
  constructor(protected readonly service: ReportMetaService) {
    super(service);
  }
}
