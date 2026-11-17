import { Card } from "@heroui/react";
import PostHeader from "./PostHeader";
import PostStates from "./PostStates";
import PostActions from "./PostActions";
import type { Post } from "../../../interface/post";
import PostComments from "./PostComments";
import { useState } from "react";
import CommentForm from "../../CommentListinning/CommentForm";
interface PostCardProps {
  post: Post;
  variant: "details" | "listing";
}
export default function PostCard({ post, variant }: PostCardProps) {
  const [isCommentFormOpen, setIsCommentFormOpen] = useState(false);
  return (
    <>
      <Card>
        <Card.Header>
          <PostHeader post={post} />
        </Card.Header>

        <Card.Content>
          {post?.image && <img src={post.image} alt={post?.body ?? "body"} />}
          {post?.body && <p>{post.body}</p>}
        </Card.Content>

        <Card.Content>
          <PostStates post={post} />
          <PostActions
            commentFormToggler={() => setIsCommentFormOpen(!isCommentFormOpen)}
          />
          <PostComments post={post} isDetails={variant == "details"} />
          {isCommentFormOpen && <CommentForm postId={post._id} />}
        </Card.Content>
      </Card>
    </>
  );
}
