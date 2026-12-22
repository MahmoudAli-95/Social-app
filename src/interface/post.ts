import type { ApiResponse } from "./ApiResponse";
import type { Comment } from "./Comment";
import type { User } from "./user";

export interface Post {
  _id: string;
  body?: string;
  image?: string;
  privacy: "public" | "friends";
  user: User;
  sharedPost?: any;
  likes: string[];
  createdAt: string;
  commentsCount: number;
  topComment?: Comment;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
}

export interface Posts {
  posts: Post[];
}

export type PostResponse = ApiResponse<Posts>;
