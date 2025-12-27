import { BiDockBottom } from "react-icons/bi";
import { useState, useEffect } from "react";
import { RiFileCopyLine } from "react-icons/ri";
import { BsFillInfoCircleFill } from "react-icons/bs";
import { FiClock } from "react-icons/fi";
import { FaEllipsisVertical } from "react-icons/fa6";
import { IoRocketSharp } from "react-icons/io5";
import { IoIosArrowRoundUp } from "react-icons/io";
import { BiSolidWidget } from "react-icons/bi";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { MdOutlineShoppingCart } from "react-icons/md";
import { MdOutlineGamepad } from "react-icons/md";
import { TbWorld } from "react-icons/tb";
import { FaMoneyCheckDollar } from "react-icons/fa6";
import { AiOutlineDollar } from "react-icons/ai";

const ImageChange = () => {
  const images = [
    "/images/moonpay-phone.png",
    "/images/Changing-image.png",
    "/images/changing-image-2.png",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-[750px] h-[420px] sm:h-[550px] lg:h-[850px] overflow-hidden mx-auto">

      <img src={images[index]} alt="" className="w-full h-full object-contain transition-opacity duration-700"/>
    </div>
  );
};

const BusinessPage = () => {
  return (
    <div className="bg-white">
      <div className="flex flex-col lg:flex-row justify-center mt-16 gap-10 px-4 lg:px-0">
        <div className="flex flex-col gap-7 lg:ml-7 text-center lg:text-left">
          <p className="text-[20px] text-[#7d00ff] font-medium">Crypto On-Ramp</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold">Boost your revenue with the world's #1 crypto on-ramp</h1>
          <p className="text-[#647280] text-[16px] font-normal max-w-full lg:max-w-none">Our on-ramp gives you global coverage, seamless revenue sharing, and zero risk of fraud or chargebacks. All in a few lines of code.</p>

          <div className="flex flex-row sm:justify-center gap-3.5">
            <button className="bg-[#7d00ff] py-2 px-7 text-white rounded-[10px] cursor-pointer">Build with us</button>

            <button className="flex flex-row gap-2 items-center bg-[#f0f0f0] py-3 px-7 rounded-[10px] cursor-pointer"><BiDockBottom /> Read Our docs</button>
          </div>
        </div>

        <div className="flex justify-center">
          <ImageChange />
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="animate-scroll flex gap-6 sm:gap-10 mb-5 px-4">
          <img src="/images/edge-logo.svg" alt="" className="h-7" />
          <img src="/public/images/phantom-logo.svg" alt="" className="h-7" />
          <img src="/public/images/MetaMask-logo-black-1.svg" alt="" className="h-7"/>
          <img src="/images/bus-Zengo-4.png" alt="" className="h-7" />
          <img src="/images/bus-logo-3.svg" alt="" className="h-7" />
          <img src="/images/bus-logo.svg" alt="" className="h-7" />
          <img src="/images/bitcoin-Bus-logo-1.png" alt="" className="h-7" />
          <img src="/images/ledger-logo.svg" alt="" className="h-7" />
          <img src="/images/exodus-logo.svg" alt="" className="h-7" />
        </div>
      </div>

      <div className="flex flex-col justify-center items-center gap-7 my-16">
        <div className="flex flex-col items-center text-2xl sm:text-3xl lg:text-4xl font-bold">
          <h2>One small snippet of code to help you</h2>
          <span className="text-[#7d00ff]">scale your business quickly.</span>
        </div>

        <p className="text-[#647280] max-w-full sm:max-w-[550px] text-sm sm:text-[20px] text-center">Our on-ramp can be integrated into your app or website in 10 minutes — see for yourself.</p>

        <div className="bg-[#f0f0f0] flex flex-row rounded-full py-3.5 px-6 items-center gap-2.5">
          <span className="text-[#7e04ff]">
            npm install --save @moonpay/react-native-moonpay-sdk
          </span>
          <button className="bg-white flex flex-row gap-2 items-center py-2.5 px-3 rounded-3xl">
            Copy <RiFileCopyLine />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-center gap-6 px-4">
        <div className="py-8 px-4 bg-black mb-7 rounded-3xl">
          <div className="flex flex-row justify-between items-center mb-2.5">
            <h3 className="text-[#999999] text-sm font-normal">Javascript</h3>

            <div className="text-white text-sm">
              <button className="bg-[#26282b] py-2 px-3 rounded-2xl">Test mode</button>
              <button className="py-2 px-3">Live mode</button>
            </div>
          </div>

          <img src="/images/MoonPay-code.png" alt="" />

          <div className="flex flex-row justify-between items-center mt-2.5">
            <p className="flex flex-row gap-1.5 items-center text-[#999999] text-sm">
              <BsFillInfoCircleFill />
              We are using your test API key as you are in sandbox mode.
            </p>

            <button className="flex flex-row gap-1.5 items-center py-2.5 px-3.5 text-white bg-[#7e04ff] rounded-full">
              Copy <RiFileCopyLine />
            </button>
          </div>
        </div>

        <img src="/images/buy-image.svg" alt="" className="shadow-2xl" />
      </div>

      <section className="flex flex-col lg:flex-row justify-center gap-7 mx-5 my-10">
        <div className="bg-[#0f424233] flex flex-col items-center gap-3 py-6 sm:px-40 rounded-2xl">
          <div className="flex flex-col gap-4 pt-16">
            <div className="bg-[#ffffff] flex flex-row items-center gap-2.5 px-3.5 py-4 rounded-xl">
              <img src="/images/Ethereum-logo.png" alt="" className="w-16" />
              <div className="flex flex-row items-center gap-20">
                <div className="font-medium">
                  <p>Ethereum(ETH)</p>
                  <p>Purchased</p>
                </div>
                <div className="text-2xl font-semibold">
                  <FiClock />
                </div>
              </div>
            </div>

            <div className="bg-[#ffffff] flex flex-row items-center gap-2.5 px-3.5 py-4 rounded-xl">
              <img
                src="/images/MoonPay-account-logo.png"
                alt=""
                className="w-16"
              />
              <div className="flex flex-row items-center gap-20">
                <div className="font-medium">
                  <p>Moonpay Account</p>
                  <p>0</p>
                </div>
                {/* <div className="text-2xl font-semibold"><FiClock /></div> */}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 mt-20 mb-7">
            <p className="text-3xl font-medium">
              No wallet? <span className="text-[#7715f5]">No problem</span>
            </p>
            <p className="w-[330px] text-center">
              We’ll help them open a BTC or ETH wallet that supports hundreds of
              assets.
            </p>
            <button className="bg-[black] text-white py-2 px-3.5 rounded-xl">
              Learn More
            </button>
          </div>
        </div>

        <div className="bg-[#c697fe] flex flex-col items-center gap-6 py-3 px-7 rounded-2xl">
          <div className="bg-white flex flex-col gap-5 py-2.5 px-4 rounded-2xl mt-[58px]">
            <div className="flex flex-row justify-between items-center">
              <p className="text-[#495669]">Revenue</p>
              <FaEllipsisVertical className="text-[#495669]" />
            </div>
            <div className="bg-[#f7f7f8] flex flex-row gap-22 items-center py-3 px-14 rounded-full">
              <p className="text-[#9ba3af] text-sm font-semibold hover:text-[#8d3bf7] ">
                Today
              </p>
              <p className="text-[#9ba3af] text-sm font-semibold hover:text-[#8d3bf7]">
                30 days
              </p>
              <p className="text-[#9ba3af] text-sm font-semibold hover:text-[#8d3bf7]">
                All
              </p>
            </div>
            <div className="flex flex-row justify-between">
              <p className="text-[27px] font-semibold">$463K</p>
              <p className="bg-[#f5ebff] text-sm text-[#8d3bf7] font-semibold py-2 px-4 rounded-full">
                3%
              </p>
            </div>
          </div>
          <p className="text-white text-3xl text-center font-semibold w-[250px] mt-14">
            Revenue sharing <span className="text-black">from the start</span>
          </p>
          <p className="text-center text-white text-sm w-[390px]">
            You can enter your revenue sharing percentage when setting up your
            developer account.
          </p>
          <button className="bg-black text-white py-2.5 px-5 rounded-xl">
            Build With Us
          </button>
        </div>
      </section>

      <section className="flex flex-col lg:flex-row justify-center items-center gap-6">
        <div className="star-background flex flex-col justify-center items-center gap-4 bg-black my-10 py-10 px-16 rounded-2xl">
          <div className="flex flex-col gap-12 pt-20">
            <div className="flex flex-row justify-center items-center gap-10">
              <img src="/public/images/android-logo.svg" alt="" className="w-40"/>
              <img src="/public/images/ios-logo.png" alt="" className="w-30" />
            </div>
            <div className="flex justify-end">
              <img src="/public/images/MoonPay-bgremove-design.png" alt="" className="w-30"/>
            </div>
          </div>
          <p className="w-[270px] mt-10 text-white text-center text-2xl font-semibold">
            We're <span className="text-[#af6ff7]">plug and play</span> with
            your codebase
          </p>

          <button className="bg-white py-2.5 px-5 rounded-xl">
            Get setup with us
          </button>
        </div>

        <div className="bg-[#3c0680] flex flex-col gap-4 justify-center items-center py-7 px-4 rounded-2xl">
          <img src="/public/images/Moonpay-Dashboard.png" alt="" className="w-full max-w-[650px] pt-8"/>
          <p className="w-[300px] mt-14 text-white text-center text-2xl font-semibold">
            You're <span className="text-[#b8ff9a]">always</span> in control
            with our dashboard
          </p>
          <button className="bg-white py-2.5 px-5 rounded-xl">
            See our dashboard
          </button>
        </div>
      </section>

      <section className="bg-[#eff3f9] flex flex-col lg:flex-row justify-between items-center gap-7 py-3 my-10 mx-7 rounded-2xl">
        <div className="flex flex-col gap-2 ml-38">
          <p className="text-[30px] font-medium">
            No Chargebacks. <span className="text-[#7715f5]">Guaranteed.</span>
          </p>
          <p className="max-w-full lg:w-[450px]">We handle all the card processing, so you’ll never need to worry about fraud or disputes.</p>
        </div>

        <div className="">
          <img src="/public/images/round-image.png" alt="" className="w-[550px]"/>
        </div>
      </section>

      <section className="flex flex-col lg:flex-row gap-6 justify-center my-5 px-4">
        <div className="bg-[#c08dfe] flex flex-col gap-4 px-13 rounded-2xl">
          <div className="bg-white flex flex-col gap-4 p-4 mt-20 rounded-2xl">
            <div className="bg-[#7d00ff] flex flex-row justify-between items-center py-3 px-2.5 text-white font-light rounded-xl">
              <div className="flex flex-row items-center gap-1.5">
                <IoRocketSharp />
                <p>Go live</p>
              </div>
              <div className="">
                <IoIosArrowRoundUp className="text-xl" />
              </div>
            </div>
            <div className="flex flex-row justify-between items-center py-3 px-2.5 rounded-xl border-2 border-[#e4e4e6]">
              <div className="flex flex-row items-center gap-1.5">
                <BiSolidWidget />
                <p>Implement Widget</p>
              </div>
              <div className="">
                <IoIosCheckmarkCircle className="text-xl text-[#47e256]" />
              </div>
            </div>

            <div className="flex flex-row justify-between items-center py-3 px-2.5 rounded-xl border-2 border-[#e4e4e6]">
              <div className="flex flex-row items-center gap-1.5">
                <BiSolidWidget />
                <p>Configure fees</p>
              </div>
              <div className="">
                <IoIosCheckmarkCircle className="text-xl text-[#47e256]" />
              </div>
            </div>

            <div className="flex flex-row justify-between items-center py-3 px-2.5 rounded-xl border-2 border-[#e4e4e6]">
              <div className="flex flex-row items-center gap-1.5">
                <BiSolidWidget />
                <p>Select currencies</p>
              </div>
              <div className="">
                <IoIosCheckmarkCircle className="text-xl text-[#47e256]" />
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-3 mt-7">
            <p className="text-[30px] font-medium">
              Get setup in <span className="text-[#7715f5]">10 minutes</span>
            </p>
            <p className="w-[400px] text-center">
              Our test environment and docs make integrating with MoonPay easy.
            </p>

            <button className="bg-black text-white py-2.5 px-5 rounded-xl mb-10">
            Build With Us
          </button>
          </div>
          
        </div>

        <div className="bg-[#eff3f9] flex flex-col items-center gap-4">
          <img src="/images/Better_Approval_Rates.png" alt="" className="w-[700px]"/>
          <div className="flex flex-col justify-center items-center">
            <p>
              Built for{" "}
              <span className="text-[#7715f5]">better approval rates</span>
            </p>
            <p className="w-[440px] text-center">
              We help more buyers successfully pay by card and complete a
              purchase.
            </p>
          </div>
          <button></button>
        </div>
      </section>

      <section className="bg-black flex flex-col justify-between my-7 pb-25 text-white">
        
        <div className="flex flex-col justify-center items-center mx-10">
          <p className="text-[64px] font-medium mt-24 mb-7">Committed to compliance</p>
          <div className="flex flex-row gap-4">
            <div className="bg-[#1b1b1b] p-7 rounded-2xl">
              <img src="/public/images/licensed-world-new.png" alt="" className="w-[400px]"/>
              <p className="text-[24px] w-[300px] font-medium"> Licensed nationwide across the U.S.</p>
              <p className="w-[330px] mt-2.5">MoonPay holds money transmitter licenses in all 50 states, including a New York BitLicense, giving you complete regulatory coverage across the country.</p>
            </div>
            <div className="flex flex-row gap-4">
              <div className="bg-[#1b1b1b] p-7 rounded-2xl">
                <img src="/images/security-new.png" alt="" className="w-[400px]"/>
                <p className="text-[24px] w-[310px] font-medium mt-7">Industry-leading security certifications</p>
                <p>Independently certified to SOC 2, PCI DSS, and ISO 27001 to safeguard your business.</p>
            </div>
            </div>
            <div className="flex flex-row gap-4">
              <div className="bg-[#1b1b1b] p-7 rounded-2xl">
                <img src="/images/regulated-world-new.png" alt="" className="w-[400px]"/>
                <div className="">
                  <p className="text-[24px] w-[310px] font-medium">Regulated in 180+ countries</p>
                  <p className="mt-2.5">Operate globally with regulatory registrations across the UK, EU (MiCA approved), Canada, Australia, Italy, Ireland, Jersey and more.</p>
                </div>
            </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col justify-center items-center gap-20 mt-32">
          <h2 className="text-[64px] text-center w-[900px] font-bold">Built for the companies shaping the future of finance</h2>

          <div className="grid grid-cols-3 justify-center gap-2 mx-16">
            <div className="bg-[#1a1a1a] flex flex-col gap-3 p-7 rounded-2xl">
              <div className="bg-[#262626] text-[26px] w-14 py-2.5 px-3.5 rounded-xl">
                <MdOutlineAccountBalanceWallet />
              </div>
              <p className="text-2xl font-medium">Wallets and exchanges</p>
              <p className="text-[20px] text-[#a5a9ad] font-medium">Increase deposits, withdrawals, swaps, and transfers worldwide.</p>
            </div>
            
            <div className="bg-[#1a1a1a] flex flex-col gap-3 p-7 rounded-2xl">
              <div className="bg-[#262626] text-[26px] w-14 py-2.5 px-3.5 rounded-xl">
                <MdOutlineShoppingCart />
              </div>
              <p className="text-2xl font-medium">Marketplaces and platforms</p>
              <p className="text-[20px] text-[#a5a9ad] font-medium">Accept crypto at checkout and pay sellers in fiat or stablecoins.</p>
            </div>
            <div className="bg-[#1a1a1a] flex flex-col gap-3 p-7 rounded-2xl">
              <div className="bg-[#262626] text-[26px] w-14 py-2.5 px-3.5 rounded-xl">
                <MdOutlineGamepad />
              </div>
              <p className="text-2xl font-medium">Gaming and consumer apps</p>
              <p className="text-[20px] text-[#a5a9ad] font-medium">Let users buy, sell, send, and swap without leaving the experience.</p>
            </div>
            <div className="bg-[#1a1a1a] flex flex-col gap-3 p-7 rounded-2xl">
              <div className="bg-[#262626] text-[26px] w-14 py-2.5 px-3.5 rounded-xl">
                <TbWorld />
              </div>
              <p className="text-2xl font-medium">Enterprises and fintechs</p>
              <p className="text-[20px] text-[#a5a9ad] font-medium">Use stablecoins for cross border payouts, settlement, and treasury.</p>
            </div>
            <div className="bg-[#1a1a1a] flex flex-col gap-3 p-7 rounded-2xl">
              <div className="bg-[#262626] text-[26px] w-14 py-2.5 px-3.5 rounded-xl">
                <FaMoneyCheckDollar />
              </div>
              <p className="text-2xl font-medium">Payment service providers</p>
              <p className="text-[20px] text-[#a5a9ad] font-medium">Add crypto and stablecoin rails to your payment stack so merchants can accept, convert, and settle globally through one integration.</p>
            </div>
            <div className="bg-[#1a1a1a] flex flex-col gap-3 p-7 rounded-2xl">
              <div className="bg-[#262626] text-[26px] w-14 py-2.5 px-3.5 rounded-xl">
                <AiOutlineDollar />
              </div>
              <p className="text-2xl font-medium">Payroll and workforce platforms</p>
              <p className="text-[20px] text-[#a5a9ad] font-medium">Pay contractors and employees worldwide in stablecoins or local fiat, with near-instant settlement and less cross-border friction.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col justify-center items-center gap-7 mt-30 mx-8">
        <h1 className="text-[64px] font-semibold">Hear from our partners</h1>
        
        <div className="bg-[#f9f8fb] flex flex-row items-center gap-9 p-8 mt-14 rounded-2xl">
          
          <img src="/public/images/ledger-1.jpg" alt="" className="w-[600px] rounded-2xl"/>

          <div className="flex flex-col gap-5">
            <img src="/public/images/ledger-logo.svg" alt="" className="w-[100px]"/>
            
            <p className="text-[24px] font-semibold w-[400px]">Right from day one, MoonPay's exceptional product surpassed our expectations, thanks to its seamless integration process that allowed us to hit the ground running effortlessly.</p>
            
            <p className="w-[450px]">What truly sets MoonPay apart is the consistent and reliable support that accompanies this journey – quick, effective, and always there when we needed it. Their comprehensive developer website is invaluable; it provides solutions to integration challenges, making it a go-to resource. Moreover, MoonPay's responsive support team truly listens to our needs, enhancing the overall experience and making them a great partner to work with.</p>
            
            <div className="flex flex-row items-center gap-2">
              <img src="/public/images/ledger-mark.png" alt="" className="w-14"/>
              <p className="text-[20px] font-semibold">The Ledger Team</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#994edf] py-25 mt-40">
        <div className="bg-white flex flex-col justify-center gap-10 items-center mx-50 pt-15 pb-33 rounded-3xl">
          <p className="text-[64px] text-center font-semibold w-180">Move value anywhere with MoonPay</p>
          <div className="bg-[#f9f8fb] flex flex-row items-center gap-10 py-2 pl-5 rounded-full">
            <p className="text-[#beb5b8] font-medium">What's your work email?</p>
            <button className="bg-black py-4 px-6 text-white rounded-full cursor-pointer">Get in Touch</button>
          </div>
        </div>
      </section>
    </div>
  );
};
export default BusinessPage;
