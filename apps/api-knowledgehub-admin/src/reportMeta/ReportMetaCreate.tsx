import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  NumberInput,
  ReferenceInput,
  SelectInput,
} from "react-admin";
import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const ReportMetaCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <NumberInput label="fileSizeMB" source="fileSizeMb" />
        <ReferenceInput
          source="mediaItem.id"
          reference="MediaItem"
          label="MediaItem"
        >
          <SelectInput optionText={MediaItemTitle} />
        </ReferenceInput>
        <NumberInput step={1} label="pages" source="pages" />
      </SimpleForm>
    </Create>
  );
};
