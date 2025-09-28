import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  DateTimeInput,
  ReferenceInput,
  SelectInput,
  TextInput,
} from "react-admin";

import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const EventMetaCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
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
    </Create>
  );
};
