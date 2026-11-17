import { Outlet } from "react-router-dom";
import ToggleAuth from "../../components/Auth/ToggleAuth/ToggleAuth";

export default function AuthLayout() {
  return (
    <>
      <main className=""  >
        <div className=" rounded-2xl max-w-3xl mx-auto flex flex-col  bg-blue-300" >
          <ToggleAuth />
          
            <Outlet />
          
        </div>
      </main>
    </>
  );
}
