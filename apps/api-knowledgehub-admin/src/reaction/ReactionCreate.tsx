import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  SelectInput,
  ReferenceInput,
  TextInput,
} from "react-admin";
import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const ReactionCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <SelectInput
          source="kind"
          label="kind"
          choices={[
            { label: "like", value: "Like" },
            { label: "save", value: "Save" },
            { label: "bookmark", value: "Bookmark" },
          ]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <ReferenceInput
          source="mediaItem.id"
          reference="MediaItem"
          label="mediaItem"
        >
          <SelectInput optionText={MediaItemTitle} />
        </ReferenceInput>
        <TextInput label="userId" source="userId" />
      </SimpleForm>
    </Create>
  );
};
