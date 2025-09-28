import * as React from "react";
import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceField,
} from "react-admin";
import { MEDIAITEM_TITLE_FIELD } from "../mediaItem/MediaItemTitle";

export const EventMetaShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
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
      </SimpleShowLayout>
    </Show>
  );
};
