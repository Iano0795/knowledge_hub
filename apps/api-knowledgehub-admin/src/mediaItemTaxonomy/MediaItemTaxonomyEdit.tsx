import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  ReferenceInput,
  SelectInput,
} from "react-admin";
import { MediaItemTitle } from "../mediaItem/MediaItemTitle";
import { TaxonomyTitle } from "../taxonomy/TaxonomyTitle";

export const MediaItemTaxonomyEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <ReferenceInput
          source="mediaItem.id"
          reference="MediaItem"
          label="MediaItem"
        >
          <SelectInput optionText={MediaItemTitle} />
        </ReferenceInput>
        <ReferenceInput
          source="taxonomy.id"
          reference="Taxonomy"
          label="Taxonomy"
        >
          <SelectInput optionText={TaxonomyTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Edit>
  );
};
