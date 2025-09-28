import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  ReferenceField,
  TextField,
  DateField,
  ReferenceManyField,
  Datagrid,
  BooleanField,
} from "react-admin";

import { MEDIAITEM_TITLE_FIELD } from "./MediaItemTitle";
import { TAXONOMY_TITLE_FIELD } from "../taxonomy/TaxonomyTitle";
import { SUBMISSION_TITLE_FIELD } from "../submission/SubmissionTitle";
import { AUTHOR_TITLE_FIELD } from "../author/AuthorTitle";
import { PROVIDER_TITLE_FIELD } from "../provider/ProviderTitle";

export const MediaItemShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <ReferenceField label="Author" source="author.id" reference="Author">
          <TextField source={AUTHOR_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="body" source="body" />
        <DateField source="createdAt" label="Created At" />
        <TextField label="ID" source="id" />
        <TextField label="language" source="language" />
        <ReferenceField
          label="Provider"
          source="provider.id"
          reference="Provider"
        >
          <TextField source={PROVIDER_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="publishedAt" source="publishedAt" />
        <TextField label="slug" source="slug" />
        <TextField label="status" source="status" />
        <TextField label="summary" source="summary" />
        <TextField label="title" source="title" />
        <TextField label="type" source="typeField" />
        <DateField source="updatedAt" label="Updated At" />
        <TextField label="visibility" source="visibility" />
        <ReferenceManyField
          reference="Author"
          target="mediaItemId"
          label="Authors"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="avatarUrl" source="avatarUrl" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="email" source="email" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="MediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="name" source="name" />
            <TextField label="org" source="org" />
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="Comment"
          target="mediaItemId"
          label="Comments"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="body" source="body" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="mediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="parentId" source="parentId" />
            <TextField label="status" source="status" />
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="userId" source="userId" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="EventMeta"
          target="mediaItemId"
          label="EventMetas"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="endAt" source="endAt" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="MediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="regUrl" source="regUrl" />
            <TextField label="startAt" source="startAt" />
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="venue" source="venue" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="MediaAsset"
          target="mediaItemId"
          label="MediaAssets"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="bytes" source="bytes" />
            <TextField label="checksum" source="checksum" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="durationSec" source="durationSec" />
            <TextField label="height" source="height" />
            <TextField label="ID" source="id" />
            <TextField label="kind" source="kind" />
            <ReferenceField
              label="mediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="mime" source="mime" />
            <TextField label="storageKey" source="storageKey" />
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="url" source="url" />
            <TextField label="variants" source="variants" />
            <TextField label="width" source="width" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="MediaItemTaxonomy"
          target="mediaItemId"
          label="MediaItemTaxonomies"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="MediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <ReferenceField
              label="Taxonomy"
              source="taxonomy.id"
              reference="Taxonomy"
            >
              <TextField source={TAXONOMY_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="PodcastMeta"
          target="mediaItemId"
          label="PodcastMetas"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="episodeNo" source="episodeNo" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="MediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="rssGuid" source="rssGuid" />
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="Provider"
          target="mediaItemId"
          label="Providers"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="contactEmail" source="contactEmail" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="MediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="name" source="name" />
            <ReferenceField
              label="Submission"
              source="submission.id"
              reference="Submission"
            >
              <TextField source={SUBMISSION_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="updatedAt" label="Updated At" />
            <BooleanField label="verified" source="verified" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="Reaction"
          target="mediaItemId"
          label="Reactions"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <TextField label="kind" source="kind" />
            <ReferenceField
              label="mediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="userId" source="userId" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="ReportMeta"
          target="mediaItemId"
          label="ReportMetas"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="fileSizeMB" source="fileSizeMb" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="MediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="pages" source="pages" />
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="Submission"
          target="mediaItemId"
          label="Submissions"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="MediaItem"
              source="mediaitem.id"
              reference="MediaItem"
            >
              <TextField source={MEDIAITEM_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="notes" source="notes" />
            <TextField label="reviewerId" source="reviewerId" />
            <TextField label="state" source="state" />
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
