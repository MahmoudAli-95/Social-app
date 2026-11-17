import { MessageCircle, Share, ThumbsUp } from "lucide-react";
interface PostActionProps {
  commentFormToggler: () => void;
}
export default function PostActions({ commentFormToggler }: PostActionProps) {
  return (
    <div className="Post-actions flex justify-evenly border-t-2 pt-3 mt-4">
      <button className="flex gap-1" type="button">
        <ThumbsUp />
        <span>Like</span>
      </button>
      <button onClick={commentFormToggler} className="flex gap-1" type="button">
        <MessageCircle />
        <span>Comments</span>
      </button>
      <button className="flex gap-1" type="button">
        <Share />
        <span>Share</span>
      </button>
    </div>
  );
}
