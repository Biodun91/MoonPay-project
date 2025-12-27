import { IoMdCheckmark } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import { IoIosCheckmarkCircle } from "react-icons/io";

const CryptoCardBuy = () => {
  return (
    <div className="w-[350px] bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="h-[200px] bg-gradient-to-b from-[#0c0d3d] to-[#3b2a85] p-5 flex justify-center items-center">
        <div className="bg-white w-[90%] h-[180px] rounded-3xl p-6 shadow-lg">
          <h1 className="text-3xl font-bold">$200</h1>
          <p className="text-gray-500 text-sm">0.0022 BTC</p>

          <div className="flex mt-4 gap-3 justify-center">
            {["$100", "$200", "$300", "$500"].map((amt) => (
              <button
                key={amt}
                className="bg-gray-100 rounded-full text-sm font-medium"
              >
                {amt}
              </button>
            ))}
          </div>

          <button className="bg-[#08f055ea] text-black text-[12px] font-semibold w-full mt-4 rounded-full flex items-center justify-center gap-2">
            <IoMdCheckmark /> purchase successfully
          </button>
        </div>
      </div>

      <div className="p-6 text-left">
        <h2 className="text-3xl font-bold">Buy</h2>
        <p className="text-gray-500 mt-3">
          Buy crypto instantly with Apple Pay, Google Pay or your card. PayPal,
          Venmo and bank transfers are also available in select regions.
        </p>
        <button className="bg-black text-white px-5 py-3 rounded-full mt-5">
          Buy Crypto
        </button>
      </div>
    </div>
  );
};

const CryptoCardSell = () => {
  return (
    <div className="w-[350px] bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="h-[200px] bg-gradient-to-b from-[#d9e6ff] to-[#c0b7f0] p-5 flex justify-center items-center">
        <div className="bg-white w-[90%] h-[180px] rounded-2xl p-6 shadow-lg">
          <h1 className="text-3xl font-bold">0.083 ETH</h1>
          <p className="text-gray-500 text-sm">You receive $250.00</p>

          <div className="flex justify-between bg-gray-100 rounded-xl mt-2">
            <div className="flex items-center gap-2">
              <span>@jack.green</span>
            </div>
            <span className="font-medium">$9,981.76</span>
          </div>

          <button className="bg-black text-white text-[12px] w-full mt-4 rounded-full flex items-center justify-center gap-2">
            Verifying
          </button>
        </div>
      </div>

      <div className="p-6 text-left">
        <h2 className="text-3xl font-bold">Sell</h2>
        <p className="text-gray-500 mt-3">
          Sell crypto instantly at the best available rate directly to your
          bank, card or MoonPay Balance.
        </p>
        <button className="bg-black text-white px-5 py-3 rounded-full mt-[41px]">
          Sell Crypto
        </button>
      </div>
    </div>
  );
};

const CryptoCardSendReceive = () => {
  return (
    <div className="w-[350px] bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="h-[200px] bg-gradient-to-b from-[#2a0e52] to-[#a47de8] p-5 flex justify-center items-center">
        <div className="bg-white w-[90%] h-[180px] rounded-3xl p-6 shadow-lg">
          <h1 className="text-3xl font-bold">$100</h1>
          <p className="text-gray-500 text-sm">0.710 SOL</p>

          <div className="mt-4 bg-gray-100 rounded-full text-center text-sm">
            happy birthday!
          </div>

          <button className="bg-black text-white text-[12px] w-full mt-4 rounded-full">
            Send
          </button>
        </div>
      </div>

      <div className="p-6 text-left">
        <h2 className="text-3xl font-bold">Send & Receive</h2>
        <p className="text-gray-500 mt-3">
          Send & receive crypto instantly with MoonTags — no wallet addresses,
          no chain fees.
        </p>
        <button className="bg-black text-white px-5 py-3 rounded-full mt-[41px]">
          Send and Receive
        </button>
      </div>
    </div>
  );
};

const HomePage = () => {
  return (
    <div className="container-2 bg-[#ffffff]">
      <div className="flex justify-center items-center text-5xl pt-12 font-bold">
        Experience crypto, effortlessly
      </div>

      <div className="overflow-hidden mt-15">
        <div className="animate-scroll flex gap-10">
          <img src="/images/master-card-logo.png" alt="" className="h-10" />
          <img src="/images/visa-logo.png" alt="" className="h-10" />
          <img src="/images/apple-pay-logo.png" alt="" className="h-10" />
          <img src="/images/google-pay-logo.png" alt="" className="h-10" />
          <img src="/images/paypal.png" alt="" className="h-10" />
          <img src="/images/interact-logo.png" alt="" className="h-10" />
          <img src="/images/revolut-pay.png" alt="" className="h-10" />
        </div>
      </div>

      {/* THREE CARDS SECTION */}
      <div className="w-full flex justify-center gap-7 mt-14">
        <CryptoCardBuy />
        <CryptoCardSell />
        <CryptoCardSendReceive />
      </div>

      <div className="container-2 bg-gradient-to-b from-[#ffff] from-10% via-[#a47de8] via-20% to-[#000000] to-85% mt-[100px] pt-[300px] flex flex-col justify-center items-center text-white font-bold">
        <p className="text-xl text-[#BBBBBB]">
          Trusted by millions of users across 180 countries.
        </p>
        <h1 className="text-[184px]">35,000,000+</h1>
        <p className="text-xl text-[#BBBBBB]">Verified accounts</p>
      </div>
      <div className="">
        <video
          src="/video/video-animation.webm"
          autoPlay
          loop
          muted
          className="w-full"
        ></video>
      </div>

      <div className="flex flex-col mt-20 ml-[90px] gap-7">
        <div className="flex flex-row items-center text-sm">
          <img src="/images/small-star-logo.png" alt="" className="w-7" />
          <p>TrustScore 4.0(102K Reviews)</p>
        </div>

        <h2 className="text-5xl font-semibold">See what our customers say</h2>

        <p className="w-[500px] text-[20px] text-[#404040] font-semibold">
          With over 100,000 reviews, MoonPay is one of the most reviewed and
          highest scoring platforms for crypto.
        </p>

        <button className="bg-black py-4 w-[120px] rounded-full text-white text-[16px] font-medium">
          Reviews
        </button>
      </div>

      <div className="flex flex-col gap-2.5 mt-24">
        
        {/* Upper animation */}
        
        <div className="upper-animation flex flex-row gap-1.5">
          <div className="bg-[#f9f8fb] flex flex-col gap-7 w-[470px] p-[50px] rounded-4xl">
            <div className="flex flex-row gap-10 items-center">
              <div className="flex flex-row gap-1">
                <div className=""><FaStar /></div>
                <div className=""><FaStar /></div>
                <div className=""><FaStar /></div>
                <div className=""><FaStar /></div>
                <div className=""><FaStar /></div>
              </div>

              <div className="">
                <div className="flex flex-row gap-3 items-center py-1 px-1 border rounded-xl font-sm">
                  <IoIosCheckmarkCircle /> Verified Review
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-7">
              <p>
                The whole process went smoother than I imagined and without any
                irritating roadblocks. That was a refreshing transaction.
              </p>

              <p>Olivier Jacobson</p>
            </div>
          </div>

          <div className="">
            <div className="bg-[#f9f8fb] flex flex-col gap-7 w-[470px] p-[50px] rounded-4xl">
              <div className="flex flex-row gap-10 items-center">
                <div className="flex flex-row gap-1">
                  <div className="">
                    <FaStar />
                  </div>
                  <div className="">
                    <FaStar />
                  </div>
                  <div className="">
                    <FaStar />
                  </div>
                  <div className="">
                    <FaStar />
                  </div>
                  <div className="">
                    <FaStar />
                  </div>
                </div>

                <div className="">
                  <div className="flex flex-row gap-3 items-center py-1 px-1 border rounded-xl font-sm">
                    <IoIosCheckmarkCircle /> Verified Review
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-7">
                <p>
                  Very simple to complete the process. MoonPay sends you an email when each step of the transaction is complete. You’re never wondering what the status is because they always update you in real time. MoonPay is my preferred way to buy crypto in the US.
                </p>

                <p>Wiliam. M</p>
              </div>
            </div>
          </div>
        </div>

        
        {/* Lower animation */}
        <div className="lower-animation flex flex-row gap-1.5">
          {/* Card 1 */}
          <div className="bg-[#f9f8fb] flex flex-col gap-7 w-[470px] p-[50px] rounded-4xl">
            <div className="flex flex-row gap-10 items-center">
              <div className="flex flex-row gap-1">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <div className="flex flex-row gap-3 items-center py-1 px-1 border rounded-xl font-sm">
                <IoIosCheckmarkCircle /> Verified Review
              </div>
            </div>

            <div className="flex flex-col gap-7">
              <p>The whole process went smoother than I imagined and without any irritating roadblocks. That was a refreshing transaction.</p>
              
              <p>Olivier Jacobson</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#f9f8fb] flex flex-col gap-7 w-[470px] p-[50px] rounded-4xl">
            <div className="flex flex-row gap-10 items-center">
              <div className="flex flex-row gap-1">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <div className="flex flex-row gap-3 items-center py-1 px-1 border rounded-xl font-sm">
                <IoIosCheckmarkCircle /> Verified Review
              </div>
            </div>

            <div className="flex flex-col gap-7">
              <p>It’s an easy platform to purchase crypto and send directly to my different wallets. One path to minimise fees instead of multiple wallet transfers requiring fees every time.</p>
              
              <p>Stuart Graham</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#a360e4] p-20 mt-22">
        
        <div className="bg-[#ffffff] flex flex-col justify-center items-center gap-5 py-20 rounded-3xl">
          
          <div className="flex flex-row gap-3">
            
            <div className="flex flex-row justify-center item-center gap-1.5 text-[12px]">
              <img src="/public/images/apple-logo.png" alt="" className="w-[20px]" />
              <p>4.4 ★ on App Store</p>
            </div>
            
            <p>|</p>
            
            <div className="flex flex-row justify-center item-center gap-1.5 text-[12px]">
              <img src="/public/images/play-store-logo.png" alt="" className="w-[20px]" />
              <p>4.5 ★ on Google Play</p>
            </div>
          </div>
          
          <h3 className="text-[64px] w-[600px] text-center font-semibold">The future of money starts with you</h3>
          
          <img src="/public/images/QR-Code-2.png" alt="" className="w-[520px]"/>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
