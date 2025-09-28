import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  ReferenceInput,
  SelectInput,
} from "react-admin";
import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const CommentCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="body" multiline source="body" />
        <ReferenceInput
          source="mediaItem.id"
          reference="MediaItem"
          label="mediaItem"
        >
          <SelectInput optionText={MediaItemTitle} />
        </ReferenceInput>
        <TextInput label="parentId" source="parentId" />
        <SelectInput
          source="status"
          label="status"
          choices={[
            { label: "VISIBLE", value: "Visible" },
            { label: "HIDDEN", value: "Hidden" },
            { label: "FLAGGED", value: "Flagged" },
          ]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <TextInput label="userId" source="userId" />
      </SimpleForm>
    </Create>
  );
};
