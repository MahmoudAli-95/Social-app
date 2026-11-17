import axios from "axios";

export async function getPostComment(token: string | null, postId: string) {
  return axios.request({
    url: `https://route-posts.routemisr.com/posts/${postId}/comments`,
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function createPostComment(
  token: string | null,
  postId: string,
  data: FormData,
) {
  return axios.request({
    url: `https://route-posts.routemisr.com/posts/${postId}/comments`,
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data,
  });
}
