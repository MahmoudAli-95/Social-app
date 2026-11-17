import axios from "axios";
import type { PostformData } from "../components/Posts/components/PostForm";

const baseUrl = "https://route-posts.routemisr.com";
const postsEndpoint = "posts";

export async function getAllPosts(token: string | null) {
  return await axios.request({
    url: `${baseUrl}/${postsEndpoint}`,
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function getSinglePost(token: string | null, postId: string) {
  return await axios.request({
    url: `${baseUrl}/${postsEndpoint}/${postId}`,
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function createPost(token: string | null, data: PostformData) {
  return await axios.request({
    url: "https://route-posts.routemisr.com/posts",
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data,
  });
}

export async function deletePost(token: string | null, postId: string) {
  return await axios.request({
    url: `${baseUrl}/${postsEndpoint}/${postId}`,
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
