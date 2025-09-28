import * as graphql from "@nestjs/graphql";
import { EventMetaResolverBase } from "./base/eventMeta.resolver.base";
import { EventMeta } from "./base/EventMeta";
import { EventMetaService } from "./eventMeta.service";

@graphql.Resolver(() => EventMeta)
export class EventMetaResolver extends EventMetaResolverBase {
  constructor(protected readonly service: EventMetaService) {
    super(service);
  }
}
