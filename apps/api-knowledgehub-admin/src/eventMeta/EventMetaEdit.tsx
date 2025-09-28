import * as React from "react";

import {
  Edit,
  SimpleForm,
  EditProps,
  DateTimeInput,
  ReferenceInput,
  SelectInput,
  TextInput,
} from "react-admin";

import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const EventMetaEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <DateTimeInput label="endAt" source="endAt" />
        <ReferenceInput
          source="mediaItem.id"
          reference="MediaItem"
          label="MediaItem"
        >
          <SelectInput optionText={MediaItemTitle} />
        </ReferenceInput>
        <TextInput label="regUrl" source="regUrl" />
        <DateTimeInput label="startAt" source="startAt" />
        <TextInput label="venue" source="venue" />
      </SimpleForm>
    </Edit>
  );
};
