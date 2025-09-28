import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  NumberInput,
  ReferenceInput,
  SelectInput,
} from "react-admin";
import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const ReportMetaEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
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
    </Edit>
  );
};
