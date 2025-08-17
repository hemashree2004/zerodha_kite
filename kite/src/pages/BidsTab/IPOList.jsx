// File: src/pages/BidsTab/IPOList.jsx
import React from "react";

const ipoData = [
  {
    name: "CRIZAC",
    company: "Crizac",
    date: "2nd — 4th Jul",
    priceRange: "233 - 245",
    minAmount: "14945",
    status: "Apply",
  },
  {
    name: "WHITEFORCE",
    company: "Happy Square Outsourcing Services",
    date: "3rd — 7th Jul",
    priceRange: "72 - 76",
    minAmount: "121600",
    status: "Apply",
  },
  {
    name: "META",
    company: "Meta Infotech",
    date: "4th — 8th Jul",
    priceRange: "153 - 161",
    minAmount: "128800",
    status: "Apply",
  },
  {
    name: "ARISINFRA",
    company: "Arisinfra Solutions",
    date: "18th — 20th Jun",
    priceRange: "210 - 222",
    minAmount: "14874",
    status: "Closed",
  },
];

const IPOList = () => {
  return (
    <div>
      <div className="grid grid-cols-5 text-sm text-gray-500 font-semibold border-b pb-2">
        <span>Instrument</span>
        <span>Date</span>
        <span>Price (₹)</span>
        <span>Min. amount (₹)</span>
        <span></span>
      </div>
      {ipoData.map((ipo, index) => (
        <div
          key={index}
          className="grid grid-cols-5 text-sm items-center py-3 border-b hover:bg-gray-50"
        >
          <div>
            <div className="font-medium text-gray-800">{ipo.name}</div>
            <div className="text-xs text-gray-500">{ipo.company}</div>
          </div>
          <div>{ipo.date}</div>
          <div>{ipo.priceRange}</div>
          <div>{ipo.minAmount}</div>
          <div>
            <button
              className={`px-4 py-1 text-sm rounded ${
                ipo.status === "Apply"
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              {ipo.status}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default IPOList;
