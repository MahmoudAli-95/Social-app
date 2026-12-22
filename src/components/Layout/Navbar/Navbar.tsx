import { Home, User, MessageSquare, MenuIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button, Dropdown, Separator } from "@heroui/react";
import { useAuth } from "../../../context/AuthContext";

export default function Navbar() {
  const [urlPath, setUrlPath] = useState("/home");
  const { pathname } = useLocation();
  const { removeUserToken, currentUser } = useAuth();
  const navigate = useNavigate();

  function logoutHandler() {
    removeUserToken();
    navigate("/auth/login");
  }

  useEffect(() => {
    if (
      pathname === "/home" ||
      pathname === "/profile" ||
      pathname === "/notification"
    ) {
      setUrlPath(pathname);
    }
  }, [pathname]);

  return (
    <header className="container mx-auto bg-white border-b border-slate-200 px-6 py-2.5 flex items-center justify-between shadow-xs">
      {/* NavLogo */}
      <div className="flex items-center gap-3">
        <div className="bg-[#1e1b4b] text-white font-extrabold px-3 py-1.5 rounded-xl text-xs tracking-wider">
          ROUTE
        </div>
        <span className="font-extrabold text-xl text-slate-900">
          Route Posts
        </span>
      </div>

      {/* NavLinks */}
      <div className="hidden md:flex items-center bg-slate-50/80 border border-slate-200/70 rounded-full px-6 py-2 shadow-xs gap-10">
        <Link
          to="/home"
          className={
            urlPath === "/home"
              ? "flex items-center gap-2 text-blue-600 font-semibold text-sm transition-colors"
              : "flex items-center gap-2 text-slate-500 font-medium text-sm hover:text-slate-900 transition-colors"
          }
        >
          <Home className="w-4 h-4" />
          Home
        </Link>
        <Link
          to={`/profile/${currentUser?._id}`}
          className={
            urlPath.includes("profile")
              ? "flex items-center gap-2 text-blue-600 font-semibold text-sm transition-colors"
              : "flex items-center gap-2 text-slate-500 font-medium text-sm hover:text-slate-900 transition-colors"
          }
        >
          <User className="w-4 h-4" />
          Profile
        </Link>
        <Link
          to="/notification"
          className={
            urlPath === "/notification"
              ? "flex items-center gap-2 text-blue-600 font-semibold text-sm transition-colors"
              : "flex items-center gap-2 text-slate-500 font-medium text-sm hover:text-slate-900 transition-colors"
          }
        >
          <MessageSquare className="w-4 h-4" />
          Notification
        </Link>
      </div>

      {/* profile-Details */}
      <div className="flex items-center gap-3 bg-slate-50/80 border border-slate-200/70 rounded-full px-3 py-1.5 shadow-xs">
        <img
          src={currentUser?.photo}
          alt={currentUser?.name}
          className="w-7 h-7 rounded-full object-cover"
        />
        <span className="text-sm font-semibold text-slate-800">
          {currentUser?.name}
        </span>

        <Dropdown>
          <Button
            isIconOnly
            aria-label="Menu"
            variant="secondary"
            className="text-slate-500 hover:text-slate-800 focus:outline-none p-1 w-4 h-4"
          >
            <MenuIcon className="outline-none " />
          </Button>
          <Dropdown.Popover className="min-w-55">
            <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
              <Dropdown.Section>
                <Dropdown.Item id="profile" textValue="Edit file">
                  <div className="flex h-8 items-start justify-center pt-px"></div>
                  <div className="flex flex-col">
                    {/* <Button
                      onClick={() => navigate(`/profile/${currentUser?._id}`)}
                      className="bg-transparent text-gray-500"
                    >
                      Profile
                    </Button> */}
                    <Button
                      onClick={() => {
                        console.log("Current User ID is:", currentUser?._id);
                        if (currentUser?._id) {
                          navigate(`/profile/${currentUser._id}`);
                        } else {
                          console.log("User ID is missing!");
                        }
                      }}
                      className="bg-transparent text-gray-500"
                    >
                      Profile
                    </Button>
                  </div>
                </Dropdown.Item>
              </Dropdown.Section>
              <Separator />
              <Dropdown.Section>
                <Dropdown.Item textValue="LogOut" variant="danger">
                  <div className="flex flex-col">
                    <Button
                      onClick={logoutHandler}
                      className="bg-transparent text-danger"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-log-out preview-icon"
                      >
                        <path d="m16 17 5-5-5-5" />
                        <path d="M21 12H9" />
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      </svg>{" "}
                      LogOut
                    </Button>
                  </div>
                </Dropdown.Item>
              </Dropdown.Section>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </div>
    </header>
  );
}
