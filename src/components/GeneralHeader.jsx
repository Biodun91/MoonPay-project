import { Link } from "react-router-dom";
import { CgMenuGridR } from "react-icons/cg";
import { IoIosGlobe } from "react-icons/io";

const GeneralHeader = () => {
  return (
    <div className="w-screen px-10 py-3.5 bg-[#F9F8FB] shadow-sm">
      {/* Desktop menu */}
      <div className="container flex justify-between items-center">
        {/* Left-menu */}
        <div className="flex items-center gap-16">
          <div className="flex justify-center items-center">
            <img
              src="/public/images/MoonPay-color-logo.png"
              alt=""
              className="h-6"
            />
          </div>

          <div className="flex flex-row items-center gap-5">
            <Link to="">Individual</Link>
            <Link to="/business">Business</Link>
            <Link to="">Buy</Link>
            <Link to="">Sell</Link>
            <Link to="">Swap</Link>
            <CgMenuGridR />
          </div>
        </div>

        <div className="flex flex-row items-center gap-7">
          
          <IoIosGlobe className=""/>
          <div className="">
            <button className="py-2 px-5 bg-black text-white rounded-xl">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneralHeader;
