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

export const SubmissionList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"Submissions"}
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
        <TextField label="notes" source="notes" />
        <TextField label="reviewerId" source="reviewerId" />
        <TextField label="state" source="state" />
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
