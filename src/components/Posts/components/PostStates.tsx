import { MessageSquare, Repeat, ThumbsUp } from "lucide-react";
import { Link } from "react-router-dom";
import type { Post } from "../../../interface/post";
interface PostStatesProps {
  post:Post
}
export default function PostStates({post}: PostStatesProps) {

  const {likesCount, sharesCount, commentsCount, _id: postId} = post

  return (
    <div className="flex justify-between">
      <div className="likes flex items-center gap-1">
        <ThumbsUp size={12} />
        <button type="button">{likesCount} likes</button>
      </div>

      <div className="other-states flex gap-2 items-center">
        <span className="likes flex items-center gap-1">
          <Repeat size={12} />
          <button type="button">{sharesCount} Shares</button>
        </span>
        <span className="likes flex items-center gap-1">
          <MessageSquare size={12} />
          <button type="button">{commentsCount} comments</button>
        </span>

        <Link to={`/post/${postId}`}>View Details</Link>
      </div>
    </div>
  );
}
