import { RiFacebookBoxFill } from "react-icons/ri";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { IoIosGlobe } from "react-icons/io";

const GeneralFooter = () => {
  return <div className="bg-black px-25 pt-15 text-white">
    
    <div className="">
      <img src="/public/images/MoonPay-logo-white.svg" alt="" className="w-[100px]"/>
    </div>

    <div className="grid grid-cols-4 gap-4 text-sm pt-5">
      
      <div className="flex flex-col gap-2.5">
        
        <p className="text-[16px] font-medium">Personal</p>
        
        <a href="" className="text-sm text-[#625e57]">Buy Crypto</a>
        <a href="" className="text-sm text-[#625e57]">Sell Crypto</a>
        <a href="" className="text-sm text-[#625e57]">Swap Crypto</a>
        <a href="" className="text-sm text-[#625e57]">Learn about Crypto</a>
        <a href="" className="text-sm text-[#625e57]">Crypto Price</a>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <p className="text-[16px] font-medium">Business</p>

        <a href="" className="text-sm text-[#625e57]">On Ramps</a>
        <a href="" className="text-sm text-[#625e57]">Off Ramps</a>
        <div className="flex flex-row items-center gap-2.5 ">
          <a href="" className="text-sm text-[#625e57] hover:text-white">Virtual Accounts</a>
          <a href="" className="bg-[#7d00ff] p-1 text-sm rounded-[7px] ">New</a>
        </div>
        <a href="" className="text-sm text-[#625e57]">MoonPay Discover</a>
        <a href="" className="text-sm text-[#625e57]">MoonPay Commerce</a>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <p className="text-[16px] font-medium">Company</p>

        <a href="" className="text-sm text-[#625e57]">About Us</a>
        <div className="flex flex-row items-center gap-2.5 ">
          <a href="" className="text-sm text-[#625e57] hover:text-white">Careers</a>
          <a href="" className="bg-[#7d00ff] p-1 text-sm rounded-[7px] ">We're hiring!</a>
        </div>
        <a href="" className="text-sm text-[#625e57]">Newsroom</a>
        <a href="" className="text-sm text-[#625e57]">Media</a>
        <a href="" className="text-sm text-[#625e57]">Changelog</a>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <p className="text-[16px] font-medium">Support</p>

        <a href="" className="text-sm text-[#625e57]">API Docs</a>
        <a href="" className="text-sm text-[#625e57]">Help Center</a>
        <a href="" className="text-sm text-[#625e57]">Contact Us</a>
        <a href="" className="text-sm text-[#625e57]">Status</a>
        <a href="" className="text-sm text-[#625e57]">Security</a>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <p className="text-[16px] font-medium">Learn</p>

        <a href="" className="text-sm text-[#625e57]">What is Blockchain?</a>
        <a href="" className="text-sm text-[#625e57]">What are NFTs?</a>
        <a href="" className="text-sm text-[#625e57]">What is Bitcoin mining?</a>
        <a href="" className="text-sm text-[#625e57]">What is DeFi?</a>
        <a href="" className="text-sm text-[#625e57]">What is crypto staking?</a>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <p className="text-[16px] font-medium">Buy</p>

        <a href="" className="text-sm text-[#625e57]">Buy Bitcoin</a>
        <a href="" className="text-sm text-[#625e57]">Buy Ethereum</a>
        <a href="" className="text-sm text-[#625e57]">Buy Solana</a>
        <a href="" className="text-sm text-[#625e57]">Buy Cardano</a>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <p className="text-[16px] font-medium">Sell</p>

        <a href="" className="text-sm text-[#625e57]">Sell Bitcoin</a>
        <a href="" className="text-sm text-[#625e57]">Sell Ethereum</a>
        <a href="" className="text-sm text-[#625e57]">Sell XRP</a>
        <a href="" className="text-sm text-[#625e57]">Sell Solana</a>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <p className="text-[16px] font-medium">Swap</p>

        <a href="" className="text-sm text-[#625e57]">Swap Ethereum</a>
        <a href="" className="text-sm text-[#625e57]">Swap SOL</a>
        <a href="" className="text-sm text-[#625e57]">Swap Aave</a>
        <a href="" className="text-sm text-[#625e57]">Swap Chainlink</a>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <p className="text-[16px] font-medium mb-3">Crypto Prices</p>

        <a href="" className="text-sm text-[#625e57]">Bitcoin Price</a>
        <a href="" className="text-sm text-[#625e57]">Ethereum Price</a>
        <a href="" className="text-sm text-[#625e57]">Dogecoin Price</a>
        <a href="" className="text-sm text-[#625e57]">XRP Price</a>
        <a href="" className="text-sm text-[#625e57]">Cardano Price</a>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <p className="text-[16px] font-medium mb-3">Legal</p>

        <a href="" className="text-sm text-[#625e57]">Licenses</a>
        <a href="" className="text-sm text-[#625e57]">Privacy Policy</a>
        <a href="" className="text-sm text-[#625e57]">Cookie Policy</a>
        <a href="" className="text-sm text-[#625e57]">Terms of Use</a>
      </div>
    </div>

    <div className="flex flex-row justify-between mt-15">
      
      {/* Right-div */}
      <div className=" flex flex-col gap-7">
        
        <div className="flex flex-row items-center gap-10 text-3xl">
          <RiFacebookBoxFill />
          <FaXTwitter />
          <FaLinkedin />
          <FaInstagram />
          <IoLogoYoutube />
        </div>
        
        <div className="flex flex-row item-center gap-4">
          <div className="">
            <input type="email" placeholder="Email Address" className="bg-[#1a1a1a] w-[300px] py-2 px-3 rounded-sm"/>
          </div>
          <button className=" bg-[#2a2a2a] p-2.5 rounded-xl">Subscribe</button>
        </div>
        
        <div className="flex flex-row gap-2 text-[#625e57]">
          <MdOutlineCheckBoxOutlineBlank className="text-xl"/>
          <p className="text-sm w-[450px]">Check this box to receive communications from MoonPay. You can unsubscribe at any time. We look after your data - see our privacy policy.</p>
        </div>
      </div>

      {/* Left-div */}
      <div className="flex flex-col gap-[70px]">
        
        <div className="flex flex-row justify-end items-center gap-5">
          <IoIosGlobe className=""/>
          <p>English</p>
        </div>
        
        <div className="flex flex-row gap-2">
          <img src="/public/images/app-store-card.png" alt="" />
          <img src="/public/images/google-play-card.png" alt="" />
        </div>
      </div>
    </div>

    <div className="text-sm text-[#625e57] py-8">
      <p>All rights reserved. MoonPay USA LLC is a registered money service business (NMLS ID: 2071245). For Law Enforcement requests please direct your official document to our compliance team here.</p>
    </div>

  </div>;
};

export default GeneralFooter;
