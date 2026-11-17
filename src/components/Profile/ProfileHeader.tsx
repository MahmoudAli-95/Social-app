import type { FC } from "react";
import { Camera, Edit3 } from "lucide-react";

interface ProfileHeaderProps {
  name?: string;
  username?: string;
  avatar?: string;
  coverImage?: string;
  bio?: string;
  onEditProfile?: () => void;
}

export const ProfileHeader: FC<ProfileHeaderProps> = ({
  name,
  username,
  avatar,
  coverImage,
  bio = "Welcome to my profile!",
  onEditProfile,
}) => {
  return (
    <div className="w-full bg-white shadow-sm rounded-b-2xl overflow-hidden border border-slate-200">
      {/* Cover Photo Section */}
      <div className="relative h-48 md:h-80 w-full bg-slate-200 overflow-hidden">
        <img
          src={
            coverImage ||
            "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?q=80&w=1200&auto=format&fit=crop"
          }
          alt="Cover"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Info Section */}
      <div className="container mx-auto px-4 md:px-8 pb-6">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between -mt-16 md:-mt-20 gap-4 mb-4">
          {/* Avatar & Names */}
          <div className="flex flex-col md:flex-row items-center md:items-end gap-6 text-center md:text-left">
            <div className="relative group">
              <img
                src={avatar}
                alt={name}
                className="w-36 h-36 md:w-40 md:h-40 rounded-full border-4 border-white object-cover shadow-lg bg-white"
              />
              <button className="absolute bottom-2 right-2 bg-slate-900/70 hover:bg-slate-900 text-white p-2 rounded-full shadow-md transition-all">
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <div className="mb-2">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                {name}
              </h1>
              <p className="text-sm font-medium text-slate-500">@{username}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onEditProfile}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm transition-all"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Bio Section */}
        {bio && (
          <div className="max-w-xl text-center md:text-left text-slate-600 text-sm mt-2 border-t border-slate-100 pt-3">
            <p>{bio}</p>
          </div>
        )}
      </div>
    </div>
  );
};
