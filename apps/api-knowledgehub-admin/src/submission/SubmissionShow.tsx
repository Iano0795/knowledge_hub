import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceField,
  ReferenceManyField,
  Datagrid,
  BooleanField,
} from "react-admin";

import { MEDIAITEM_TITLE_FIELD } from "../mediaItem/MediaItemTitle";
import { SUBMISSION_TITLE_FIELD } from "./SubmissionTitle";

export const SubmissionShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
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
        <ReferenceManyField
          reference="Provider"
          target="submissionId"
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
      </SimpleShowLayout>
    </Show>
  );
};
