// import { useQuery } from "@tanstack/react-query";
// import { useAuth } from "../../context/AuthContext";
// import { getProfileInfo } from "../../services/Profile.service";

// interface ProfileInfoProps {
//   userId: string;
// }
// export default function ProfileInfo({ userId }: ProfileInfoProps) {
//   const { token } = useAuth();
//   const { data } = useQuery({
//     queryKey: ["profile", userId],
//     queryFn: () => getProfileInfo(token, userId),
//     select: (data) => data.data.data.user,
//     enabled: !!userId,
//   });

// }

import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { getProfileInfo } from "../../services/Profile.service";
import { Loader } from "../../shared/Loader/Loader";
import { ProfileHeader } from "./ProfileHeader";

interface ProfileInfoProps {
  userId: string;
}

export default function ProfileInfo({ userId }: ProfileInfoProps) {
  const { token } = useAuth();

  const {
    data: user,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["profile", userId],
    queryFn: () => getProfileInfo(token, userId),
    select: (data) => data.data.data.user,
    enabled: !!userId,
  });

  if (isLoading) return <Loader />;
  if (isError || !user)
    return <div className="text-center py-4">Failed to load profile.</div>;

  return (
    <ProfileHeader
      name={user.name}
      username={user.username || user.email.split("@")[0]}
      avatar={user.photo}
      coverImage={
        user.cover ||
        "https://timelinecovers.pro/facebook-cover/download/anime-dragon-ball-super-goku-on-colorful-background-facebook-cover.jpg"
      }
      onEditProfile={() => console.log("Edit profile clicked")}
    />
  );
}
