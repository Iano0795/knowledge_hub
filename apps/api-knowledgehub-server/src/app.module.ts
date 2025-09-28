import { Module } from "@nestjs/common";
import { ProviderModule } from "./provider/provider.module";
import { AuthorModule } from "./author/author.module";
import { ReactionModule } from "./reaction/reaction.module";
import { MediaItemTaxonomyModule } from "./mediaItemTaxonomy/mediaItemTaxonomy.module";
import { MediaItemModule } from "./mediaItem/mediaItem.module";
import { MediaAssetModule } from "./mediaAsset/mediaAsset.module";
import { SubmissionModule } from "./submission/submission.module";
import { TaxonomyModule } from "./taxonomy/taxonomy.module";
import { PodcastMetaModule } from "./podcastMeta/podcastMeta.module";
import { ReportMetaModule } from "./reportMeta/reportMeta.module";
import { AuditLogModule } from "./auditLog/auditLog.module";
import { EventMetaModule } from "./eventMeta/eventMeta.module";
import { CommentModule } from "./comment/comment.module";
import { HealthModule } from "./health/health.module";
import { PrismaModule } from "./prisma/prisma.module";
import { SecretsManagerModule } from "./providers/secrets/secretsManager.module";
import { ServeStaticModule } from "@nestjs/serve-static";
import { ServeStaticOptionsService } from "./serveStaticOptions.service";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";

@Module({
  controllers: [],
  imports: [
    ProviderModule,
    AuthorModule,
    ReactionModule,
    MediaItemTaxonomyModule,
    MediaItemModule,
    MediaAssetModule,
    SubmissionModule,
    TaxonomyModule,
    PodcastMetaModule,
    ReportMetaModule,
    AuditLogModule,
    EventMetaModule,
    CommentModule,
    HealthModule,
    PrismaModule,
    SecretsManagerModule,
    ConfigModule.forRoot({ isGlobal: true }),
    ServeStaticModule.forRootAsync({
      useClass: ServeStaticOptionsService,
    }),
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: (configService: ConfigService) => {
        const playground = configService.get("GRAPHQL_PLAYGROUND");
        const introspection = configService.get("GRAPHQL_INTROSPECTION");
        return {
          autoSchemaFile: "schema.graphql",
          sortSchema: true,
          playground,
          introspection: playground || introspection,
        };
      },
      inject: [ConfigService],
      imports: [ConfigModule],
    }),
  ],
  providers: [],
})
export class AppModule {}
