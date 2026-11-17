import { isAxiosError } from "axios";
import PostCard from "./components/PostCard";
// import { toast } from "@heroui/react";
import { getAllPosts } from "../../services/Post.service";
import { useAuth } from "../../context/AuthContext";
import type { Post } from "../../interface/post";
import ErrorMessage from "../../shared/ErrorMessage/ErrorMessage";
import { Loader } from "../../shared/Loader/Loader";
import { useQuery } from "@tanstack/react-query";

export default function Postlisting() {
  const { token } = useAuth();

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["allPosts"],
    queryFn: () => getAllPosts(token),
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
