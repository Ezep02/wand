import { Outlet } from "react-router";
import EditorSidebar from "../EditorSidebar";

const EditorLayout = () => {

  //  bg-[#0d0d0f]
  return (
    <div className="flex h-screen overflow-hidden">

      <EditorSidebar />

      <div className="min-w-0 flex-1 overflow-y-auto  bg-[#FFFCF5]">
        <Outlet />
      </div>
    </div>
  );
};

export default EditorLayout;
