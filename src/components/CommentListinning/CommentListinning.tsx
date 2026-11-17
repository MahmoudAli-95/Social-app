import { useQuery } from "@tanstack/react-query";
import { getPostComment } from "../../services/comment.service";
import { useAuth } from "../../context/AuthContext";
import type { Comment } from "../../interface/Comment";
import CommentItem from "./CommentItem";

interface CommentListinningProps {
  postId: string;
}
export default function CommentListinning({ postId }: CommentListinningProps) {
  const { token } = useAuth();

  const { data } = useQuery({
    queryKey: ["postComments", postId],
    queryFn: () => getPostComment(token, postId),
  });

  return (
    <>
      {data &&
        data.data.data.comments.map((comment: Comment) => {
          return <CommentItem comment={comment} />;
        })}
    </>
  );
}
