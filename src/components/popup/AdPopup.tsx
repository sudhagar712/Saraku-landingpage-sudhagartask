import React, { useState } from "react";
import { X } from "lucide-react";
import banner from "../../assets/bannerimg.png";

const AdPopup: React.FC = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-4 sm:px-6">
      <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 w-full max-w-3xl relative shadow-lg flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-pink-600"
          onClick={() => setVisible(false)}
        >
          <X size={24} />
        </button>

        {/* Left Section - Text */}
        <div className="md:w-1/2 w-full text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Still using <span className="text-pink-600">System Billing?</span>
          </h2>
          <p className="mt-3 text-gray-600 text-sm sm:text-base">
            Switch to{" "}
            <span className="text-pink-600 font-semibold">Mobile App</span> and
            instantly take bills using a{" "}
            <span className="text-pink-600">wireless connection!</span>
          </p>
          <div className="mt-4 text-yellow-500 font-semibold text-sm sm:text-base">
            ⭐ 700+ Business Accounts | 100+ Reviews
          </div>

          <div className="mt-6 space-y-3 w-full">
            <button className="bg-pink-600 text-white px-5 py-3 rounded-lg w-full font-medium hover:bg-pink-700">
              Start 14 Days Free Trial
            </button>
            <button className="border-2 border-pink-600 text-pink-600 px-5 py-3 rounded-lg w-full font-medium hover:bg-pink-50">
              Boost Your Business Now
            </button>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="md:w-1/2 w-full flex justify-center md:justify-end">
          <img
            src={banner}
            alt="Mobile App Preview"
            className="w-52 sm:w-64 md:w-[340px] lg:w-[400px] h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default AdPopup;
