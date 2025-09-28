import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  SelectInput,
  ReferenceInput,
  TextInput,
} from "react-admin";
import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const ReactionEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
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
    </Edit>
  );
};
