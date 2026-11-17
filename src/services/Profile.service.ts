import axios from "axios";

export async function getProfileInfo(token: string | null, userId: string) {
  return await axios.request({
    url: `https://route-posts.routemisr.com/users/${userId}/profile`,
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function getUserPosts(token: string | null, userId: string) {
  return await axios.request({
    url: `https://route-posts.routemisr.com/users/${userId}/posts`,
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
