import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  NumberInput,
  ReferenceInput,
  SelectInput,
  TextInput,
} from "react-admin";

import { MediaItemTitle } from "../mediaItem/MediaItemTitle";

export const PodcastMetaCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <NumberInput step={1} label="episodeNo" source="episodeNo" />
        <ReferenceInput
          source="mediaItem.id"
          reference="MediaItem"
          label="MediaItem"
        >
          <SelectInput optionText={MediaItemTitle} />
        </ReferenceInput>
        <TextInput label="rssGuid" source="rssGuid" />
      </SimpleForm>
    </Create>
  );
};
