import type { ApiResponse } from "./ApiResponse";
import type { User } from "./user";

export interface Comment {
  _id: string;
  content: string;
  commentCreator: User;
  post: string;
  parentComment: Comment;
  likes: string[];
  createdAt: string;
  repliesCount: number;
  image: string;
}
export interface Comments {
  data: Comment[];
}

export type CommentResponse = ApiResponse<Comments>;
