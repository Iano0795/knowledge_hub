import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  ReferenceInput,
  SelectInput,
  ReferenceArrayInput,
  SelectArrayInput,
} from "react-admin";

import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const AuthorCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="avatarUrl" source="avatarUrl" />
        <TextInput label="email" source="email" type="email" />
        <ReferenceInput
          source="mediaItem.id"
          reference="MediaItem"
          label="MediaItem"
        >
          <SelectInput optionText={MediaItemTitle} />
        </ReferenceInput>
        <ReferenceArrayInput source="mediaItems" reference="MediaItem">
          <SelectArrayInput
            optionText={MediaItemTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="name" source="name" />
        <TextInput label="org" source="org" />
      </SimpleForm>
    </Create>
  );
};
