import { useParams } from "react-router-dom";
import ProfileInfo from "../../components/Profile/ProfileInfo";
import Postlisting from "../../components/Profile/Postlisting";

export default function ProfilePage() {
  const { userId = "" } = useParams();
  return (
    <>
      <div className="container mx-auto">
        <div className="grid grid-cols-12 gap-8">
          <div className=" col-span-12 post-listing space-y-8">
            <ProfileInfo userId={userId} />
            <Postlisting userId={userId} />
          </div>
          {/* Profile Info */}
        </div>
      </div>
    </>
  );
}
