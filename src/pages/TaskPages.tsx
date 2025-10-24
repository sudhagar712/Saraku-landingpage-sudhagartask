import React from "react";

const TaskPages = () => {
  const data = [
    {
      id: 1,
      name: "India",
      code: "+91",
      decimalLength: 2,
      currencySymbol: "₹",
      origin: "india",
      validation: {
        createdAt: 1632141528000,
        updatedAt: 1632141528000,
        id: 2,
        origin: "india",
        maxWeightLength: 20,
        maxPrizeLength: 10,
        maxQuantityLength: 10,
        minMailLength: 3,
        maxMailLength: 40,
        minBusinessNameLength: 3,
        maxBusinessNameLength: 30,
        minDelivaryKm: 0,
        maxDelivaryKm: 1000,
        minMobileNumberLength: 10,
        maxMobileNumberLength: 13,
        minBuyerNameLength: 3,
        maxBuyerNameLength: 30,
        promoCodeLength: 10,
        taxFormat: "GST",
      },
      customerSupports: [
        {
          id: 3,
          name: "Installation Support",
          mobileNumber: "+91 8015519149",
          language: "Tamil",
          accountType: "ADMIN",
        },
        {
          id: 4,
          name: "General Queries",
          mobileNumber: "+91 8300967097",
          language: "Tamil",
          accountType: "ADMIN",
        },
        {
          id: 5,
          name: "Enquiry",
          mobileNumber: "0413 2227097",
          language: "Tamil",
          accountType: "ADMIN",
        },
      ],
    },
  ];

  const country = data[0];
  const supports = country.customerSupports;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center text-blue-700">
          Country Information
        </h1>

        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">
            Basic Info
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li><strong>Name:</strong> {country.name}</li>
            <li><strong>Country Code:</strong> {country.code}</li>
            <li><strong>Currency Symbol:</strong> {country.currencySymbol}</li>
            <li><strong>Decimal Length:</strong> {country.decimalLength}</li>
            <li><strong>Origin:</strong> {country.origin}</li>
          </ul>
        </div>

        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">
            Customer Support
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 text-sm">
              <thead className="bg-pink-500 text-white">
                <tr>
                  <th className="border p-2">ID</th>
                  <th className="border p-2">Name</th>
                  <th className="border p-2">Language</th>
                  <th className="border p-2">Account Type</th>
                  <th className="border p-2">Mobile Number</th>
                </tr>
              </thead>
              <tbody>
                {supports.map((s, index) => (
                  <tr
                    key={s.id}
                    className={`${index % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-gray-100`}
                  >
                    <td className="border p-2 text-center">{index + 1}</td>
                    <td className="border p-2 font-medium">{s.name}</td>
                    <td className="border p-2">{s.language}</td>
                    <td className="border p-2">{s.accountType}</td>
                    <td className="border p-2 text-blue-600 underline">
                      <a href={`tel:${s.mobileNumber}`}>{s.mobileNumber}</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskPages;
