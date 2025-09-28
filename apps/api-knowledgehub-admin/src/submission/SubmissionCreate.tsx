import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  TextInput,
  ReferenceArrayInput,
  SelectArrayInput,
} from "react-admin";

import { MediaItemTitle } from "../mediaItem/MediaItemTitle";
import { ProviderTitle } from "../provider/ProviderTitle";

export const SubmissionCreate = (props: CreateProps): React.ReactElement => {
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
        <TextInput label="notes" multiline source="notes" />
        <ReferenceArrayInput source="providers" reference="Provider">
          <SelectArrayInput
            optionText={ProviderTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="reviewerId" source="reviewerId" />
        <SelectInput
          source="state"
          label="state"
          choices={[
            { label: "DRAFT", value: "Draft" },
            { label: "SUBMITTED", value: "Submitted" },
            { label: "APPROVED", value: "Approved" },
            { label: "REJECTED", value: "Rejected" },
          ]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
      </SimpleForm>
    </Create>
  );
};
