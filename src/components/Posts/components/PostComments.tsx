import { useState } from "react";
import type { Post } from "../../../interface/post";
import CommentItem from "../../CommentListinning/CommentItem";
import CommentListinning from "../../CommentListinning/CommentListinning";

interface PostCommentProps {
  post: Post;
  isDetails: boolean;
}

export default function PostComments({ post, isDetails }: PostCommentProps) {
  const [showMoreComments, setShowMoreComments] = useState(false);

  if (isDetails) {
    return <CommentListinning postId={post._id} />;
  }

  const { topComment, commentsCount, _id } = post;

  return (
    <>
      {topComment && !showMoreComments && <CommentItem comment={topComment} />}
      {commentsCount > 1 && !showMoreComments && (
        <button
          onClick={() => setShowMoreComments(true)}
          className="text-blue-600"
        >
          View more comments
        </button>
      )}
      {showMoreComments ? (
        <>{commentsCount > 1 && <CommentListinning postId={_id} />}</>
      ) : (
        ""
      )}
    </>
  );
}
