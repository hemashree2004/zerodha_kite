import React from "react";

const GovtSecurities = () => {
  const securities = [
    {
      type: "GSEC",
      instrument: "7.09% GS 2074",
      yield: "7.11%",
      endsOn: "Thu, 10 Jul 2025",
    },
    {
      type: "GSEC",
      instrument: "NEW GS 2032",
      yield: "6.30%",
      endsOn: "Thu, 10 Jul 2025",
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Govt. securities ({securities.length})</h2>
      <table className="w-full text-sm text-left border border-gray-200">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="p-2">Type</th>
            <th className="p-2">Instrument</th>
            <th className="p-2">Yield</th>
            <th className="p-2">Ends On</th>
            <th className="p-2">Order Value</th>
          </tr>
        </thead>
        <tbody>
          {securities.map((sec, index) => (
            <tr key={index} className="border-t hover:bg-gray-50">
              <td className="p-2 text-purple-600 font-semibold">{sec.type}</td>
              <td className="p-2">{sec.instrument}</td>
              <td className="p-2">{sec.yield}</td>
              <td className="p-2">{sec.endsOn}</td>
              <td className="p-2">
                <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                  Place bid
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GovtSecurities;
