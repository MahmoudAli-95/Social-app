import { isAxiosError } from "axios";
import { useAuth } from "../../context/AuthContext";
import type { Post } from "../../interface/post";
import ErrorMessage from "../../shared/ErrorMessage/ErrorMessage";
import { Loader } from "../../shared/Loader/Loader";
import { useQuery } from "@tanstack/react-query";
import PostCard from "../Posts/components/PostCard";
import { getUserPosts } from "../../services/Profile.service";

interface PostListingProps {
  userId: string;
}
export default function Postlisting({ userId }: PostListingProps) {
  const { token } = useAuth();

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["userPosts", userId],
    queryFn: () => getUserPosts(token, userId),
  });

  return (
    <div>
      <section className="space-y-8">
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
        {data &&
          data.data.data.posts.map((post: Post) => {
            return <PostCard key={post._id} post={post} variant="listing" />;
          })}
      </section>
    </div>
  );
}
