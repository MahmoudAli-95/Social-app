import { Button, Label } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ImageIcon, Send, XIcon } from "lucide-react";
import { useRef, useState } from "react";
import { createPostComment } from "../../services/comment.service";
import { useAuth } from "../../context/AuthContext";
import { useForm } from "react-hook-form";
interface CommentFormProps {
  postId: string;
}
export interface CommentformData {
  content?: string;
  image?: File;
}
export default function CommentForm({ postId }: CommentFormProps) {
  const { handleSubmit } = useForm<CommentformData>({
    defaultValues: {
      content: "",
      image: undefined,
    },
  });
  const { token, currentUser } = useAuth();
  const queryClient = useQueryClient();
  const imgRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const [imagePreview, setImagePreview] = useState<string>("");
  const [image, setImage] = useState<File | undefined>(undefined);
  const [content, setContent] = useState<string>("");

  async function onSubmit() {
    const commentForm = new FormData();
    if (content) {
      commentForm.append("content", content);
    }
    if (image) {
      commentForm.append("image", image);
    }
    return await createPostComment(token, postId, commentForm);
  }
  const { mutate } = useMutation({
    mutationFn: onSubmit,
    onSuccess: async () => {
      onRemoveImg();
      setContent("");

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["postComments", postId] }),
        queryClient.invalidateQueries({ queryKey: ["postDetails", postId] }),
        queryClient.invalidateQueries({ queryKey: ["allPosts"] }),
      ]);
    },
    onError(error) {
      console.log("error", error);
    },
  });
  function onClickPhotoHandler() {
    imgRef.current?.click();
  }
  function onChangePhotoHandler() {
    if (imgRef.current) {
      const file = imgRef.current.files?.[0];
      if (file) {
        setImage(file);
        setImagePreview(URL.createObjectURL(file));
      }
    }
  }
  function onRemoveImg() {
    if (imgRef.current) {
      URL.revokeObjectURL(imagePreview);
      setImage(undefined);
      setImagePreview("");
    }
  }

  function onChangeContentHandler() {
    if (contentRef.current) {
      setContent(contentRef.current.value);
    }
  }

  return (
    <>
      <div className="container mx-auto bg-white rounded-2xl shadow-md p-4 border border-gray-100 font-sans">
        <form onSubmit={handleSubmit(() => mutate())}>
          {/* Header: Profile Picture & Name */}

          <div className="flex items-center gap-3 mb-4">
            <img
              src={currentUser?.photo}
              alt={currentUser?.name}
              className="w-12 h-12 rounded-full object-cover border border-gray-200"
            />
            <div className="flex flex-col items-center">
              <h2 className="font-semibold text-gray-900 text-base leading-snug">
                {currentUser?.name}
              </h2>
            </div>
          </div>

          {/* Input Area */}

          <div className="relative mb-3 flex items-center gap-1">
            <textarea
              onChange={onChangeContentHandler}
              ref={contentRef}
              placeholder={`What's on your mind, ${currentUser?.name ?? ""}`}
              className="w-full resize-none rounded-xl border border-blue-400 p-3.5 text-gray-700 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all "
            ></textarea>
            <Button isIconOnly type="submit">
              <Send size={15} />
            </Button>
          </div>

          <Label
            onClick={onClickPhotoHandler}
            className="group flex cursor-pointer items-center gap-4 absolute bottom-5  inset-e-5"
          >
            <ImageIcon size={20} />
          </Label>

          <hr className="border-gray-200 mb-3" />

          {/* Footer Actions: Attachment options & Post Button */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              {/* Photo/Video Button */}
              <input
                onChange={onChangePhotoHandler}
                ref={imgRef}
                type="file"
                accept="Image/*,video/*"
                hidden
              />
            </div>

            {/* action buttons */}
          </div>

          {/* Image */}

          {imagePreview && (
            <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3 relative">
              <img
                className="w-full object-contain object-center"
                src={imagePreview}
                alt={"Post Image"}
              />

              <Button
                onClick={onRemoveImg}
                type="button"
                isIconOnly
                variant="danger"
                aria-label="Remove image"
                className={
                  "absolute w-5.5 h-5.5 top-1 right-1 flex items-center justify-center"
                }
              >
                <XIcon size={18} />
              </Button>
            </div>
          )}
        </form>
      </div>
    </>
  );
}
