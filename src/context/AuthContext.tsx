import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { User } from "../interface/user";
import { useQuery } from "@tanstack/react-query";
import { getProfileInfo } from "../services/Profile.service";
import { jwtDecode } from "jwt-decode";
interface AuthProviderType {
  token: string | null;
  saveUserToken: (token: string) => void;
  removeUserToken: () => void;
  isAuthenticated: boolean;
  saveCurrentuserInfo: (user: User) => void;
  currentUser: User | null;
}
interface AuthProviderprops {
  children: ReactNode;
}

const authContext = createContext<AuthProviderType | null>(null);

export default function AuthProvider({ children }: AuthProviderprops) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("user_token"),
  );

  const [currentUserId, setCurrentUserId] = useState<string>("");

  useEffect(() => {
    const storedToken = localStorage.getItem("user_token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const isAuthenticated = Boolean(token);
  const [currentUser, setcurrentUser] = useState<User | null>(null);

  function saveCurrentuserInfo(user: User) {
    setcurrentUser(user);
  }

  function saveUserToken(token: string) {
    setToken(token);
    localStorage.setItem("user_token", token);
  }

  function removeUserToken() {
    setToken(null);
    localStorage.removeItem("user_token");
  }

  const { data } = useQuery({
    queryKey: ["profile", currentUserId],
    queryFn: () => getProfileInfo(token, currentUserId),
    select: (data) => data.data.data.user,
    enabled: !!currentUserId,
  });
  console.log("Profile", data);

  useEffect(() => {
    if (data) {
      setcurrentUser(data);
    }
  }, [data]);

  useEffect(() => {
    if (!token) {
      setCurrentUserId("");
      return;
    }
    try {
      const { user } = jwtDecode<{ user: string }>(token);
      setCurrentUserId(user);
    } catch (error) {
      console.log(error);
      setCurrentUserId("");
    }
  }, [token]);

  return (
    <authContext.Provider
      value={{
        token,
        saveUserToken,
        isAuthenticated,
        removeUserToken,
        saveCurrentuserInfo,
        currentUser,
      }}
    >
      {children}
    </authContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(authContext);
  if (!context) {
    throw new Error("UseAuth must be used inside AuthProvider");
  }
  return context;
}
