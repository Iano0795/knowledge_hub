import * as graphql from "@nestjs/graphql";
import { TaxonomyResolverBase } from "./base/taxonomy.resolver.base";
import { Taxonomy } from "./base/Taxonomy";
import { TaxonomyService } from "./taxonomy.service";

@graphql.Resolver(() => Taxonomy)
export class TaxonomyResolver extends TaxonomyResolverBase {
  constructor(protected readonly service: TaxonomyService) {
    super(service);
  }
}
