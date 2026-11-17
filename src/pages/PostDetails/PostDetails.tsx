import { useQuery } from "@tanstack/react-query";
import { getSinglePost } from "../../services/Post.service";
import { useAuth } from "../../context/AuthContext";
import { Loader } from "../../shared/Loader/Loader";
import ErrorMessage from "../../shared/ErrorMessage/ErrorMessage";
import { isAxiosError } from "axios";
import PostCard from "../../components/Posts/components/PostCard";
import { useParams } from "react-router-dom";

export default function PostDetails() {
  const { token } = useAuth();
  const { postId } = useParams();

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["postDetails", postId],
    queryFn: () => getSinglePost(token, postId!),
    select: (data) => data.data,
  });

  return (
    <>
      <main className="mt-5">
        <div className="container mx-auto space-y-8">
          {isLoading && <Loader />}
          {isError && (
            <ErrorMessage
              status="danger"
              error={
                isAxiosError(error)
                  ? error.response?.data.message
                  : "Something went wrong"
              }
            />
          )}
          {data && data.data.post && (
            <PostCard post={data.data.post} variant="details" />
          )}
        </div>
      </main>
    </>
  );
}
