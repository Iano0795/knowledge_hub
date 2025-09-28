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

export const EventMetaList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"EventMetas"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <DateField source="createdAt" label="Created At" />
        <TextField label="endAt" source="endAt" />
        <TextField label="ID" source="id" />
        <ReferenceField
          label="MediaItem"
          source="mediaitem.id"
          reference="MediaItem"
        >
          <TextField source={MEDIAITEM_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="regUrl" source="regUrl" />
        <TextField label="startAt" source="startAt" />
        <DateField source="updatedAt" label="Updated At" />
        <TextField label="venue" source="venue" />{" "}
      </Datagrid>
    </List>
  );
};
