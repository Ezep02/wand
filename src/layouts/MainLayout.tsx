import { Outlet } from "react-router";
import { Sidebar } from "../components/SideBar";
import SuccessAlert from "@/components/common/SuccessAlert";
import ErrorAlert from "@/components/common/ErrorAlert";
import { useGlobal } from "@/context/GlobalContext";

const MainLayout = () => {

  const {
    setErrorIsOpen,
    setSuccessIsOpen,
    successIsOpen,
    errorIsOpen,
    successMsg,
    errorMsg,
  } = useGlobal()

  //  bg-[#FFFCF5]
  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar orgName="Wand" />

      <SuccessAlert
        message={successMsg}
        show={successIsOpen}
        onClose={() => {
          setSuccessIsOpen(false)
        }}
      />

      <ErrorAlert
        message={errorMsg}
        show={errorIsOpen}
        onClose={() => {
          setErrorIsOpen(false)
        }}
      />
      <div className="min-w-0 flex-1 overflow-y-auto  bg-[#090909]">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
