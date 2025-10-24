import React from "react";
import banner from "../../assets/bannerimg.png"
import { FaApple } from "react-icons/fa";
import { IoLogoGooglePlaystore } from "react-icons/io5";

const Banner: React.FC = () => {
  return (
   <>
     <section className="flex flex-col md:mt-[100px] md:flex-row items-center gap-10  justify-between max-w-7xl mx-auto px-6 pt-28 pb-16">
        
      <div className="w-full md:w-1/2">
      <h1 className="text-pink-600 font-bold text-xl md:text-2xl ">Welcome to Saraku App</h1>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
          Mobile Billing Software in India for SMEs
        </h1>
        <p className="text-gray-600 mt-4 text-lg ">
          A billing solution designed for easy invoicing, inventory tracking, and faster sales.
        </p>
        <div className="mt-8  space-x-3 flex  ">
          <button className=" border-2  border-black  px-5 py-2 rounded-lg font-medium ">
             <div className="flex justify-center items-center  gap-3">
              <div>
<FaApple className="text-2xl" />
              </div>
              <div >
Download for iOS
              </div>
  
             </div>
           
          </button>
          <button className="border-2  border-black  px-5 py-2 rounded-lg font-medium ">
            <div className="flex justify-center items-center  gap-3">
              <div>
<IoLogoGooglePlaystore  className="text-2xl"/> 
              </div>
  Download for Android
            </div>
          
          </button>
        </div>
           <div className="mt-4">
           <button className=" border-2  border-black bg-black  text-white   px-5 py-2 md:w-[81%] w-full    rounded-lg font-medium ">
            Download for iOS
          </button>
        </div>
      </div>
      <div className="w-full md:w-1/2 mt-10 md:mt-0 flex justify-center text-center">
        <img src={banner} alt="Mobile App Preview" className="md:w-[550px] md:h-[500px]" />
      </div>
    </section>

      
   </>
 
  );
};

export default Banner;
