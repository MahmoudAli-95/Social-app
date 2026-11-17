import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function ToggleAuth() {
  const [mood, setMood] = useState("/auth/login");
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname === "/auth/login" || pathname === "/auth/register") {
      return setMood(pathname);
    }
  }, [pathname]);

  return (
    <>
      <section className=" w-2xl mx-auto">
        <div className=" mt-10 mb-10 gap-4 grid grid-cols-2 rounded-full p-3 bg-gray-300">
          <Link
            className={`py-5 text-center font-bold transition-all duration-300 
                ${
                  mood === "/auth/login"
                    ? "text-2xl bg-[#3C6F80] text-white rounded-full"
                    : "text-xl bg-transparent text-black"
                }`}
            to="/auth/login"
          >
            Login
          </Link>
          <Link
            className={`py-5 text-center font-bold transition-all duration-300 
                ${
                  mood === "/auth/register"
                    ? "text-2xl bg-[#F6DC8A] text-white rounded-full"
                    : "text-xl bg-transparent text-black"
                }`}
            to="/auth/register"
          >
            Register
          </Link>
        </div>
      </section>
    </>
  );
}
