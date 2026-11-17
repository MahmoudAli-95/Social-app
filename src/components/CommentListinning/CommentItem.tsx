import { Avatar } from "@heroui/react";
import type { Comment } from "../../interface/Comment";

interface CommentItemProps {
  comment: Comment;
}

export default function CommentItem({ comment }: CommentItemProps) {
  const {
    commentCreator: { name, photo },
    content,
    likes,
    repliesCount,
    image,
  } = comment;

  return (
    <div className="flex gap-3 items-start my-3 w-full">
      <Avatar className="w-10 h-10 shrink-0">
        <Avatar.Image src={photo} alt={name} />
      </Avatar>

      <div className="flex-1 flex flex-col gap-2">
        <div className="bg-gray-100 dark:bg-zinc-800 rounded-2xl p-3 inline-block self-start max-w-full">
          <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100">
            {name}
          </h4>

          {content && (
            <p className="text-sm text-gray-700 dark:text-gray-300 mt-1 whitespace-pre-line">
              {content}
            </p>
          )}

          {image && (
            <div className="mt-2 overflow-hidden rounded-xl">
              <img
                src={image}
                alt="Comment attachment"
                className="w-full max-h-87.5 object-cover rounded-xl"
              />
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500 font-medium px-2">
          <button className="hover:underline hover:text-gray-700 dark:hover:text-gray-300">
            Like
          </button>
          <button className="hover:underline hover:text-gray-700 dark:hover:text-gray-300">
            Reply
          </button>
          <span>{likes} likes</span>
          <span>{repliesCount} replies</span>
        </div>
      </div>
    </div>
  );
}
