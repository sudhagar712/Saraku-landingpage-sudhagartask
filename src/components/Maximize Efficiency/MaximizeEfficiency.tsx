import React from "react";

const MaximizeEfficiency = () => {
  const features = [
    {
      title: "Mobile Billing Software",
      description:
        "Upgrade your mobile billing with Saraku's advanced software for seamless processes and enhanced security.",
    },
    {
      title: "Delivery Partner",
      description:
        "Count on our dedicated delivery partners for prompt and secure order handling, ensuring a seamless experience tailored to all your needs.",
    },
    {
      title: "Online Store",
      description:
        "Empower your business with our all-in-one online store solution, ensuring a seamless digital commerce experience from start to finish.",
    },
    {
      title: "Multi-Device",
      description:
        "Seamless multi-device operation for enhanced accessibility and flexibility, empowering your team for efficient work, anywhere, anytime.",
    },
    {
      title: "Manage Accounts",
      description:
        "Experience the convenience of an all-in-one app to easily manage customer and dealer accounts, and handle various transactions with ease.",
    },
    {
      title: "Announcements",
      description:
        "Streamline billing and boost engagement with customizable announcements in various media formats.",
    },
  ];

  return (
    <div className="bg-gray-100 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-snug md:w-1/2">
          Maximize Efficiency with Our All-in-One Software
        </h1>
        <p className="mt-4 text-gray-700 md:text-lg">
          Unlock a multitude of capabilities with our all-in-one Saraku App
          Mobile billing software.
        </p>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white border-2 border-transparent hover:border-t-blue-500 shadow-md p-6 sm:p-8 rounded-xl transition-all duration-300 hover:shadow-lg"
            >
              <h2 className="font-bold text-lg mb-3">{item.title}</h2>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                {item.description}
              </p>
              <span className="text-pink-600 font-medium cursor-pointer hover:underline">
                Read more →
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MaximizeEfficiency;
