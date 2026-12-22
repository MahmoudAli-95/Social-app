import { useRef, useState } from "react";
import {
  Image,
  Smile,
  Send,
  ChevronDown,
  GlobeIcon,
  Users,
  Lock,
  XIcon,
} from "lucide-react";
import { Button, Dropdown, Label, toast } from "@heroui/react";
import { useForm } from "react-hook-form";
import { createPost } from "../../../services/Post.service";
import { useAuth } from "../../../context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
export interface PostformData {
  body?: string;
  image?: File;
}
export default function PostForm() {
  const queryClient = useQueryClient();

  // Use-Context:-
  const { token, currentUser } = useAuth();

  // Use-State:-
  const [previewImg, setpreviewImg] = useState<string>("");

  const [postBody, setPostBody] = useState<string>("");
  const [postImg, setPostImg] = useState<File | undefined>(undefined);

  // Use-Ref:-
  const postImgRef = useRef<HTMLInputElement | null>(null);
  const postBodyRef = useRef<HTMLTextAreaElement | null>(null);

  // Use-Form:-
  const { handleSubmit } = useForm<PostformData>({
    defaultValues: {
      body: "",
      image: undefined,
    },
  });

  // functions:-

  // image input functions:
  function onClickPhotoHandler() {
    if (postImgRef.current) {
      postImgRef.current.click();
    }
  }
  function onChangePhotoHandler() {
    if (postImgRef.current) {
      const file = postImgRef.current.files?.[0];
      if (file) {
        setPostImg(file);
        setpreviewImg(URL.createObjectURL(file));
      }
    }
  }
  function onRemovePhotoHandler() {
    if (postImgRef.current) {
      setpreviewImg("");
      setPostImg(undefined);
      postImgRef.current.value = "";
      URL.revokeObjectURL(previewImg);
    }
  }

  // textarea input functions:
  function onChangeBodyHandler() {
    if (postBodyRef.current) {
      setPostBody(postBodyRef.current.value);
    }
  }

  // Reset Cancel button funcvtion:
  function onCancelPostHandler() {
    onRemovePhotoHandler();
    if (postBodyRef.current) {
      postBodyRef.current.value = "";
      setPostBody("");
    }
  }
  // onSybmit functions:
  async function onSubmit() {
    const postForm = new FormData();
    if (postBody) {
      postForm.append("body", postBody);
    }
    if (postImg) {
      postForm.append("image", postImg);
    }
    return await createPost(token, postForm);
  }

  const { mutate } = useMutation({
    mutationFn: onSubmit,
    onSuccess: function (data) {
      queryClient.invalidateQueries({ queryKey: ["allPosts"] });
      toast.success(data.data.message);
      onCancelPostHandler();
    },
    onError: function (error) {
      // error
      toast.danger(
        isAxiosError(error) ? error.response?.data.message : error.message,
      );
    },
  });

  return (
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
            {/* Privacy Dropdown Badge */}

            <Dropdown>
              <Button className="flex items-center mt-0.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full text-xs font-medium transition-colors">
                Privacy <ChevronDown className="w-3.5 h-3.5 ml-0.5" />
              </Button>
              <Dropdown.Popover className="rounded-xl border border-border/80 bg-surface p-1 shadow-sm">
                <Dropdown.Menu>
                  <Dropdown.Item
                    className="rounded-lg data-[focused=true]:bg-default"
                    id="rename"
                    textValue="Public"
                  >
                    <Label className="flex items-center gap-1">
                      {" "}
                      <GlobeIcon size={15} /> Public
                    </Label>
                  </Dropdown.Item>
                  <Dropdown.Item
                    className="rounded-lg data-[focused=true]:bg-default"
                    id="duplicate"
                    textValue="Friends"
                  >
                    <Label className="flex items-center gap-1">
                      {" "}
                      <Users size={15} /> Friends
                    </Label>
                  </Dropdown.Item>
                  <Dropdown.Item
                    className="rounded-lg data-[focused=true]:bg-danger-soft"
                    id="delete"
                    textValue="Only me"
                  >
                    <Label className="flex items-center gap-1">
                      {" "}
                      <Lock size={15} /> Only me
                    </Label>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          </div>
        </div>

        {/* Input Area */}

        <div className="relative mb-3">
          <textarea
            onChange={onChangeBodyHandler}
            ref={postBodyRef}
            value={postBody}
            className="w-full resize-none rounded-xl border border-blue-400 p-3.5 text-gray-700 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          ></textarea>
        </div>

        <hr className="border-gray-200 mb-3" />

        {/* Footer Actions: Attachment options & Post Button */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            {/* Photo/Video Button */}
            <input
              onChange={onChangePhotoHandler}
              ref={postImgRef}
              type="file"
              accept="Image/*,video/*"
              hidden
            />

            <button
              onClick={onClickPhotoHandler}
              type="button"
              className="flex items-center gap-2 text-gray-600 hover:text-green-600 text-xs sm:text-sm font-medium transition-colors"
            >
              <Image className="w-5 h-5 text-emerald-500" />
              <span>Photo/video</span>
            </button>

            {/* Feeling/Activity Button */}
            <button
              type="button"
              className="flex items-center gap-2 text-gray-600 hover:text-amber-600 text-xs sm:text-sm font-medium transition-colors"
            >
              <Smile className="w-5 h-5 text-amber-500" />
              <span>Feeling/activity</span>
            </button>
          </div>

          {/* action buttons */}

          <div className="flex flex-row-reverse gap-1">
            {/* Submit Button */}
            <button
              type="submit"
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-white font-medium text-sm transition-all shadow-sm bg-blue-500 hover:bg-blue-600 active:scale-95`}
            >
              <span>Post</span>
              <Send className="w-4 h-4 rotate-45" />
            </button>

            {/* Cancle Button */}
            <button
              onClick={onCancelPostHandler}
              type="button"
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-white font-medium text-sm transition-all shadow-sm bg-red-500 hover:bg-red-600 active:scale-95
              `}
            >
              <span>Cancel</span>
              <XIcon size={20} />
            </button>
          </div>
        </div>

        {/* Image */}

        {previewImg && (
          <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3 relative">
            <img
              className="w-full object-contain object-center"
              src={previewImg}
              alt={"Post Image"}
            />

            <Button
              onClick={onRemovePhotoHandler}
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
  );
}
