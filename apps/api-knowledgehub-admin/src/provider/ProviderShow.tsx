import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  TextField,
  DateField,
  ReferenceField,
  BooleanField,
  ReferenceManyField,
  Datagrid,
} from "react-admin";

import { AUTHOR_TITLE_FIELD } from "../author/AuthorTitle";
import { PROVIDER_TITLE_FIELD } from "./ProviderTitle";
import { MEDIAITEM_TITLE_FIELD } from "../mediaItem/MediaItemTitle";
import { SUBMISSION_TITLE_FIELD } from "../submission/SubmissionTitle";

export const ProviderShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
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
        <ReferenceManyField
          reference="MediaItem"
          target="providerId"
          label="MediaItems"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <ReferenceField
              label="Author"
              source="author.id"
              reference="Author"
            >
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
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
