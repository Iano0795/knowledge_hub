import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  DateField,
  TextField,
  ReferenceField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { MEDIAITEM_TITLE_FIELD } from "../mediaItem/MediaItemTitle";
import { TAXONOMY_TITLE_FIELD } from "../taxonomy/TaxonomyTitle";

export const MediaItemTaxonomyList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"MediaItemTaxonomies"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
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
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
