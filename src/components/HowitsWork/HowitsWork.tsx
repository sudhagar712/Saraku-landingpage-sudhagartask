import React from "react";
import { CheckCircle2, PlayCircle } from "lucide-react";

const steps = [
  {
    id: 1,
    color: "from-purple-500 to-pink-500",
    title: "Create Account",
    desc: "Simple Registration, Secure OTP, Easy Log-in",
  },
  {
    id: 2,
    color: "from-orange-400 to-red-500",
    title: "Create Stocks",
    desc: "Easily handle stocks for precise inventory control.",
  },
  {
    id: 3,
    color: "from-green-400 to-emerald-500",
    title: "Add Stocks for Billing",
    desc: "Easily add stock and keep it perfectly in sync with your billing.",
  },
  {
    id: 4,
    color: "from-pink-500 to-rose-500",
    title: "Print Wireless Invoice",
    desc: "Wirelessly print invoices for quicker, smoother transactions.",
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="bg-[#f7f9fc] py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* LEFT SECTION */}
        <div>
          <p className="text-pink-500 font-semibold mb-2">Streamline</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works.
          </h2>
          <p className="text-gray-600 mb-10 max-w-lg">
            Saraku App Simplifying Inventory, Invoicing, and Printing for a
            Trouble-Free <span className="font-semibold">Business Experience.</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {steps.map((step) => (
              <div key={step.id} className="flex items-start space-x-3">
                <div
                  className={`p-[2px] rounded-full bg-gradient-to-r ${step.color}`}
                >
                  <div className="bg-white p-1 rounded-full">
                    <CheckCircle2
                      size={22}
                      className={`text-transparent bg-clip-text bg-gradient-to-r ${step.color}`}
                    />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center lg:justify-start">
            <button className="bg-white shadow-md border border-gray-200 p-4 rounded-full hover:scale-105 transition-transform">
              <PlayCircle className="text-pink-500 w-10 h-10" />
            </button>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="grid grid-cols-2 gap-5">
          <div className="bg-[#121639] text-white rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg">
            <h4 className="font-semibold mb-3 text-center">
              Create Account On SARAKU APP
            </h4>
            <img
              src="https://cdn-icons-png.flaticon.com/512/5520/5520118.png"
              alt="Create Account"
              className="w-28 h-28 object-contain"
            />
          </div>

          <div className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg">
            <h4 className="font-semibold mb-3 text-gray-800">Create Stocks</h4>
            <img
              src="https://cdn-icons-png.flaticon.com/512/6620/6620256.png"
              alt="Create Stocks"
              className="w-28 h-28 object-contain"
            />
          </div>

          <div className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg">
            <h4 className="font-semibold mb-3 text-gray-800">
              Add Stocks for Billing
            </h4>
            <img
              src="https://cdn-icons-png.flaticon.com/512/2331/2331716.png"
              alt="Add Stocks"
              className="w-28 h-28 object-contain"
            />
          </div>

          <div className="bg-[#121639] text-white rounded-2xl p-6 flex flex-col items-center justify-center shadow-lg">
            <h4 className="font-semibold mb-3 text-center">
              Print Wireless Invoice
            </h4>
            <img
              src="https://cdn-icons-png.flaticon.com/512/942/942751.png"
              alt="Print Invoice"
              className="w-28 h-28 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
