import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  TextInput,
  DateTimeInput,
} from "react-admin";

export const AuditLogEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <TextInput label="action" source="action" />
        <TextInput label="actorId" source="actorId" />
        <DateTimeInput label="at" source="at" />
        <div />
        <TextInput label="entity" source="entity" />
        <TextInput label="entityId" source="entityId" />
      </SimpleForm>
    </Edit>
  );
};
