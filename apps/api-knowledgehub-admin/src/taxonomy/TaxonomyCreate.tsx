import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  SelectInput,
  ReferenceArrayInput,
  SelectArrayInput,
} from "react-admin";

import { MediaItemTaxonomyTitle } from "../mediaItemTaxonomy/MediaItemTaxonomyTitle";

export const TaxonomyCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="key" source="key" />
        <SelectInput
          source="kind"
          label="kind"
          choices={[
            { label: "domain", value: "Domain" },
            { label: "businessStage", value: "BusinessStage" },
            { label: "format", value: "Format" },
            { label: "popularity", value: "Popularity" },
          ]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <TextInput label="label" source="label" />
        <ReferenceArrayInput
          source="mediaItemTaxonomies"
          reference="MediaItemTaxonomy"
        >
          <SelectArrayInput
            optionText={MediaItemTaxonomyTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
      </SimpleForm>
    </Create>
  );
};
