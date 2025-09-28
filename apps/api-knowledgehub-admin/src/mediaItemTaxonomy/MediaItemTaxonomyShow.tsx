import * as React from "react";
import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceField,
} from "react-admin";
import { MEDIAITEM_TITLE_FIELD } from "../mediaItem/MediaItemTitle";
import { TAXONOMY_TITLE_FIELD } from "../taxonomy/TaxonomyTitle";

export const MediaItemTaxonomyShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="ID" source="id" />
        <ReferenceField
          label="MediaItem"
          source="mediaitem.id"
          reference="MediaItem"
        >
          <TextField source={MEDIAITEM_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceField
          label="Taxonomy"
          source="taxonomy.id"
          reference="Taxonomy"
        >
          <TextField source={TAXONOMY_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="updatedAt" label="Updated At" />
      </SimpleShowLayout>
    </Show>
  );
};
