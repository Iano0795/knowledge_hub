import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  NumberInput,
  TextInput,
  SelectInput,
  ReferenceInput,
} from "react-admin";

import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const MediaAssetCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <NumberInput step={1} label="bytes" source="bytes" />
        <TextInput label="checksum" source="checksum" />
        <NumberInput step={1} label="durationSec" source="durationSec" />
        <NumberInput step={1} label="height" source="height" />
        <SelectInput
          source="kind"
          label="kind"
          choices={[
            { label: "image", value: "Image" },
            { label: "video", value: "Video" },
            { label: "audio", value: "Audio" },
            { label: "pdf", value: "Pdf" },
          ]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <ReferenceInput
          source="mediaItem.id"
          reference="MediaItem"
          label="mediaItem"
        >
          <SelectInput optionText={MediaItemTitle} />
        </ReferenceInput>
        <TextInput label="mime" source="mime" />
        <TextInput label="storageKey" source="storageKey" />
        <TextInput label="url" source="url" />
        <div />
        <NumberInput step={1} label="width" source="width" />
      </SimpleForm>
    </Create>
  );
};
