import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { LeftSideNav } from "../components/ui/LeftSideNav";
import { RightSideNav } from "../components/ui/RightSideNav";

export const Layout = () => {
  return (
    <div className="w-screen h-screen overflow-hidden overflow-y-auto bg-background">
      <Header />
      <div className="w-full flex justify-center">
        <div className="max-w-350 w-full px-5 py-5 flex gap-5">
          <LeftSideNav />
          <div className="w-full text-white">
            <Outlet />
          </div>
          <RightSideNav />
        </div>
      </div>
    </div>
  );
};
