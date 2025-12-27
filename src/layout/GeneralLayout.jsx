import GeneralHeader from "../components/GeneralHeader";
import GeneralFooter from "../components/GeneralFooter";
import { Outlet } from "react-router-dom";

const GeneralLayout = () => {
  return (
    <div className="">
      <GeneralHeader />
      <Outlet />
      <GeneralFooter />
    </div>
  );
};

export default GeneralLayout;
