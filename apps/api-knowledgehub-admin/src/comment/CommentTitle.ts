import { Comment as TComment } from "../api/comment/Comment";

export const COMMENT_TITLE_FIELD = "parentId";

export const CommentTitle = (record: TComment): string => {
  return record.parentId?.toString() || String(record.id);
};
