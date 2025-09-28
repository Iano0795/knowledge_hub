import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
} from "react-admin";
import { MediaItemTitle } from "../mediaItem/MediaItemTitle";
import { TaxonomyTitle } from "../taxonomy/TaxonomyTitle";

export const MediaItemTaxonomyCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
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
    </Create>
  );
};
