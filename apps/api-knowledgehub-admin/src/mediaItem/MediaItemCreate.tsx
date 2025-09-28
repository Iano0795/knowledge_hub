import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  ReferenceArrayInput,
  SelectArrayInput,
  TextInput,
  DateTimeInput,
} from "react-admin";

import { AuthorTitle } from "../author/AuthorTitle";
import { CommentTitle } from "../comment/CommentTitle";
import { EventMetaTitle } from "../eventMeta/EventMetaTitle";
import { MediaAssetTitle } from "../mediaAsset/MediaAssetTitle";
import { MediaItemTaxonomyTitle } from "../mediaItemTaxonomy/MediaItemTaxonomyTitle";
import { PodcastMetaTitle } from "../podcastMeta/PodcastMetaTitle";
import { ProviderTitle } from "../provider/ProviderTitle";
import { ReactionTitle } from "../reaction/ReactionTitle";
import { ReportMetaTitle } from "../reportMeta/ReportMetaTitle";
import { SubmissionTitle } from "../submission/SubmissionTitle";

export const MediaItemCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput source="author.id" reference="Author" label="Author">
          <SelectInput optionText={AuthorTitle} />
        </ReferenceInput>
        <ReferenceArrayInput source="authors" reference="Author">
          <SelectArrayInput
            optionText={AuthorTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <div />
        <ReferenceArrayInput source="comments" reference="Comment">
          <SelectArrayInput
            optionText={CommentTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput source="eventMetas" reference="EventMeta">
          <SelectArrayInput
            optionText={EventMetaTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="language" source="language" />
        <ReferenceArrayInput source="mediaAssets" reference="MediaAsset">
          <SelectArrayInput
            optionText={MediaAssetTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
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
        <ReferenceArrayInput source="podcastMetas" reference="PodcastMeta">
          <SelectArrayInput
            optionText={PodcastMetaTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceInput
          source="provider.id"
          reference="Provider"
          label="Provider"
        >
          <SelectInput optionText={ProviderTitle} />
        </ReferenceInput>
        <ReferenceArrayInput source="providers" reference="Provider">
          <SelectArrayInput
            optionText={ProviderTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <DateTimeInput label="publishedAt" source="publishedAt" />
        <ReferenceArrayInput source="reactions" reference="Reaction">
          <SelectArrayInput
            optionText={ReactionTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput source="reportMetas" reference="ReportMeta">
          <SelectArrayInput
            optionText={ReportMetaTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="slug" source="slug" />
        <SelectInput
          source="status"
          label="status"
          choices={[
            { label: "DRAFT", value: "Draft" },
            { label: "IN_REVIEW", value: "InReview" },
            { label: "PUBLISHED", value: "Published" },
            { label: "ARCHIVED", value: "Archived" },
          ]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <ReferenceArrayInput source="submissions" reference="Submission">
          <SelectArrayInput
            optionText={SubmissionTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="summary" multiline source="summary" />
        <TextInput label="title" source="title" />
        <SelectInput
          source="typeField"
          label="type"
          choices={[
            { label: "news", value: "News" },
            { label: "blog", value: "Blog" },
            { label: "video", value: "Video" },
            { label: "podcast", value: "Podcast" },
            { label: "event", value: "Event" },
            { label: "report", value: "Report" },
            { label: "toolkit", value: "Toolkit" },
            { label: "infographic", value: "Infographic" },
            { label: "case-study", value: "CaseStudy" },
            { label: "tool", value: "Tool" },
            { label: "announcement", value: "Announcement" },
          ]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <SelectInput
          source="visibility"
          label="visibility"
          choices={[
            { label: "PUBLIC", value: "Public" },
            { label: "PRIVATE", value: "Private" },
          ]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
      </SimpleForm>
    </Create>
  );
};
