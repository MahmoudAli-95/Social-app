import type { LoginFormData } from "../interface/login";
import type { RegisterFormData } from "../interface/register";
import axios from "axios";

const baseUrl = "https://route-posts.routemisr.com";
const signUpEndPoint = "users/signup";
const signInEndPoint = "users/signin";

export async function signUp(data: RegisterFormData) {
  const {
    data: {
      message,
      data: { token },
    },
  } = await axios.request({
    url: `${baseUrl}/${signUpEndPoint}`,
    method: "POST",
    data,
  });

  return { message, token };
}

export async function signIn(data: LoginFormData) {
  const {
    data: {
      message,
      data: { token, user },
    },
  } = await axios.request({
    url: `${baseUrl}/${signInEndPoint}`,
    method: "POST",
    data,
  });
  return { message, token, user };
}
