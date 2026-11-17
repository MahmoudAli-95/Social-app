import { Avatar, Button, Dropdown, Label } from "@heroui/react";
import { Earth, Ellipsis } from "lucide-react";
import type { Post } from "../../../interface/post";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "../../../services/Post.service";
import { useAuth } from "../../../context/AuthContext";
import { isAxiosError } from "axios";

interface PostCardProps {
  post: Post;
}
export default function PostHeader({ post }: PostCardProps) {
  const {
    user: { name, photo, _id },
    createdAt,
    privacy,
    _id: postId,
  } = post;
  const timeAgo = formatDistanceToNow(new Date(createdAt), {
    addSuffix: true,
  });
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: () => deletePost(token, postId),
    onSuccess: function (data) {
      alert(data.data.message);
      queryClient.invalidateQueries({ queryKey: ["allPosts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
    onError: function (error) {
      alert("Something Error");
    },
  });
  return (
    <div className="post-header flex justify-between">
      <div className="flex gap-3">
        <div className="head-avatar flex items-center gap-3">
          <Avatar>
            <Avatar.Image alt={name} src={photo} />
            <Avatar.Fallback>JD</Avatar.Fallback>
          </Avatar>
        </div>

        <div className="head-info font-medium text-sm">
          <div className="flex gap-3.5">
            <Link to={`/profile/${post.user._id}`}>{name}</Link>
            <span>{timeAgo}</span>
          </div>

          <span className="flex gap-1 items-center">
            <Earth size={12} />
            {privacy === "public" ? "Public" : "Friends"}
          </span>
        </div>
      </div>

      <Dropdown>
        <Button aria-label="Menu" variant="secondary">
          <Ellipsis size={12} />
        </Button>
        <Dropdown.Popover>
          <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
            <Dropdown.Item id="new-file" textValue="Edit Post">
              <Label>Edit Post</Label>
            </Dropdown.Item>
            <Dropdown.Item id="copy-link" textValue="Save Post">
              <Label>Save Post</Label>
            </Dropdown.Item>

            <Dropdown.Item
              onAction={mutate}
              id="delete-file"
              textValue="Delete Post"
              variant="danger"
            >
              <Label>Delete Post</Label>
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
    </div>
  );
}
