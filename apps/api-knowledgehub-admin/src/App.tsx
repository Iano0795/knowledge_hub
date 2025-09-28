import React, { useEffect, useState } from "react";
import { Admin, DataProvider, Resource } from "react-admin";
import dataProvider from "./data-provider/graphqlDataProvider";
import { theme } from "./theme/theme";
import Login from "./Login";
import "./App.scss";
import Dashboard from "./pages/Dashboard";
import { ProviderList } from "./provider/ProviderList";
import { ProviderCreate } from "./provider/ProviderCreate";
import { ProviderEdit } from "./provider/ProviderEdit";
import { ProviderShow } from "./provider/ProviderShow";
import { AuthorList } from "./author/AuthorList";
import { AuthorCreate } from "./author/AuthorCreate";
import { AuthorEdit } from "./author/AuthorEdit";
import { AuthorShow } from "./author/AuthorShow";
import { ReactionList } from "./reaction/ReactionList";
import { ReactionCreate } from "./reaction/ReactionCreate";
import { ReactionEdit } from "./reaction/ReactionEdit";
import { ReactionShow } from "./reaction/ReactionShow";
import { MediaItemTaxonomyList } from "./mediaItemTaxonomy/MediaItemTaxonomyList";
import { MediaItemTaxonomyCreate } from "./mediaItemTaxonomy/MediaItemTaxonomyCreate";
import { MediaItemTaxonomyEdit } from "./mediaItemTaxonomy/MediaItemTaxonomyEdit";
import { MediaItemTaxonomyShow } from "./mediaItemTaxonomy/MediaItemTaxonomyShow";
import { MediaItemList } from "./mediaItem/MediaItemList";
import { MediaItemCreate } from "./mediaItem/MediaItemCreate";
import { MediaItemEdit } from "./mediaItem/MediaItemEdit";
import { MediaItemShow } from "./mediaItem/MediaItemShow";
import { MediaAssetList } from "./mediaAsset/MediaAssetList";
import { MediaAssetCreate } from "./mediaAsset/MediaAssetCreate";
import { MediaAssetEdit } from "./mediaAsset/MediaAssetEdit";
import { MediaAssetShow } from "./mediaAsset/MediaAssetShow";
import { SubmissionList } from "./submission/SubmissionList";
import { SubmissionCreate } from "./submission/SubmissionCreate";
import { SubmissionEdit } from "./submission/SubmissionEdit";
import { SubmissionShow } from "./submission/SubmissionShow";
import { TaxonomyList } from "./taxonomy/TaxonomyList";
import { TaxonomyCreate } from "./taxonomy/TaxonomyCreate";
import { TaxonomyEdit } from "./taxonomy/TaxonomyEdit";
import { TaxonomyShow } from "./taxonomy/TaxonomyShow";
import { PodcastMetaList } from "./podcastMeta/PodcastMetaList";
import { PodcastMetaCreate } from "./podcastMeta/PodcastMetaCreate";
import { PodcastMetaEdit } from "./podcastMeta/PodcastMetaEdit";
import { PodcastMetaShow } from "./podcastMeta/PodcastMetaShow";
import { ReportMetaList } from "./reportMeta/ReportMetaList";
import { ReportMetaCreate } from "./reportMeta/ReportMetaCreate";
import { ReportMetaEdit } from "./reportMeta/ReportMetaEdit";
import { ReportMetaShow } from "./reportMeta/ReportMetaShow";
import { AuditLogList } from "./auditLog/AuditLogList";
import { AuditLogCreate } from "./auditLog/AuditLogCreate";
import { AuditLogEdit } from "./auditLog/AuditLogEdit";
import { AuditLogShow } from "./auditLog/AuditLogShow";
import { EventMetaList } from "./eventMeta/EventMetaList";
import { EventMetaCreate } from "./eventMeta/EventMetaCreate";
import { EventMetaEdit } from "./eventMeta/EventMetaEdit";
import { EventMetaShow } from "./eventMeta/EventMetaShow";
import { CommentList } from "./comment/CommentList";
import { CommentCreate } from "./comment/CommentCreate";
import { CommentEdit } from "./comment/CommentEdit";
import { CommentShow } from "./comment/CommentShow";
import { jwtAuthProvider } from "./auth-provider/ra-auth-jwt";

const App = (): React.ReactElement => {
  return (
    <div className="App">
      <Admin
        title={"api-knowledgehub"}
        dataProvider={dataProvider}
        authProvider={jwtAuthProvider}
        theme={theme}
        dashboard={Dashboard}
        loginPage={Login}
      >
        <Resource
          name="Provider"
          list={ProviderList}
          edit={ProviderEdit}
          create={ProviderCreate}
          show={ProviderShow}
        />
        <Resource
          name="Author"
          list={AuthorList}
          edit={AuthorEdit}
          create={AuthorCreate}
          show={AuthorShow}
        />
        <Resource
          name="Reaction"
          list={ReactionList}
          edit={ReactionEdit}
          create={ReactionCreate}
          show={ReactionShow}
        />
        <Resource
          name="MediaItemTaxonomy"
          list={MediaItemTaxonomyList}
          edit={MediaItemTaxonomyEdit}
          create={MediaItemTaxonomyCreate}
          show={MediaItemTaxonomyShow}
        />
        <Resource
          name="MediaItem"
          list={MediaItemList}
          edit={MediaItemEdit}
          create={MediaItemCreate}
          show={MediaItemShow}
        />
        <Resource
          name="MediaAsset"
          list={MediaAssetList}
          edit={MediaAssetEdit}
          create={MediaAssetCreate}
          show={MediaAssetShow}
        />
        <Resource
          name="Submission"
          list={SubmissionList}
          edit={SubmissionEdit}
          create={SubmissionCreate}
          show={SubmissionShow}
        />
        <Resource
          name="Taxonomy"
          list={TaxonomyList}
          edit={TaxonomyEdit}
          create={TaxonomyCreate}
          show={TaxonomyShow}
        />
        <Resource
          name="PodcastMeta"
          list={PodcastMetaList}
          edit={PodcastMetaEdit}
          create={PodcastMetaCreate}
          show={PodcastMetaShow}
        />
        <Resource
          name="ReportMeta"
          list={ReportMetaList}
          edit={ReportMetaEdit}
          create={ReportMetaCreate}
          show={ReportMetaShow}
        />
        <Resource
          name="AuditLog"
          list={AuditLogList}
          edit={AuditLogEdit}
          create={AuditLogCreate}
          show={AuditLogShow}
        />
        <Resource
          name="EventMeta"
          list={EventMetaList}
          edit={EventMetaEdit}
          create={EventMetaCreate}
          show={EventMetaShow}
        />
        <Resource
          name="Comment"
          list={CommentList}
          edit={CommentEdit}
          create={CommentCreate}
          show={CommentShow}
        />
      </Admin>
    </div>
  );
};

export default App;
