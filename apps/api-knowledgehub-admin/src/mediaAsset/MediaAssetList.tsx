import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  TextField,
  DateField,
  ReferenceField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { MEDIAITEM_TITLE_FIELD } from "../mediaItem/MediaItemTitle";

export const MediaAssetList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"MediaAssets"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <TextField label="bytes" source="bytes" />
        <TextField label="checksum" source="checksum" />
        <DateField source="createdAt" label="Created At" />
        <TextField label="durationSec" source="durationSec" />
        <TextField label="height" source="height" />
        <TextField label="ID" source="id" />
        <TextField label="kind" source="kind" />
        <ReferenceField
          label="mediaItem"
          source="mediaitem.id"
          reference="MediaItem"
        >
          <TextField source={MEDIAITEM_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="mime" source="mime" />
        <TextField label="storageKey" source="storageKey" />
        <DateField source="updatedAt" label="Updated At" />
        <TextField label="url" source="url" />
        <TextField label="variants" source="variants" />
        <TextField label="width" source="width" />{" "}
      </Datagrid>
    </List>
  );
};
