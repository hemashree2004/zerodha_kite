import React, { useState, useEffect } from 'react';
import axios from '../api/axiosInstance';
import InstrumentDetailsModal from './instrumentsDetailsmodal';
import emptyImage from '../assets/marketwatch.svg'; // replace with actual image path

const GTTModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selectedInstrument, setSelectedInstrument] = useState(null);

  useEffect(() => {
    const fetchInstruments = async () => {
      if (query.trim() === '') {
        setResults([]);
        return;
      }

      try {
        const res = await axios.get(`/instruments/search?q=${query}`);
        setResults(res.data || []);
      } catch (err) {
        console.error('Error fetching instruments:', err);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchInstruments();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  if (!isOpen) return null;

  const showInitialPlaceholder = query.trim() === '';

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-40 bg-black bg-opacity-40" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex justify-center items-center">
        <div className="bg-white w-[600px] h-[400px] rounded-md shadow-lg relative flex flex-col">
          {/* Search Input */}
          <div className="px-5 pt-5 pb-3 border-b">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search eg: infy bse, nifty fut, index fund, etc"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring"
              />
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-400 hidden sm:block">
                Ctrl + Shift + F
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            {showInitialPlaceholder ? (
              <div className="text-center opacity-70">
                <img
                  src={emptyImage}
                  alt="Find instrument"
                  className="mx-auto mb-5 w-24 h-24 object-contain"
                />
                <h3 className="text-xl font-semibold text-gray-700">Find an instrument</h3>
                <p className="text-gray-500 text-sm mt-1">
                  Use the above search bar to find an instrument
                </p>
              </div>
            ) : results.length === 0 ? (
              <p className="text-sm text-gray-500">No instruments found.</p>
            ) : (
              <ul className="w-full max-h-56 overflow-y-auto divide-y">
                {results.map((inst, idx) => (
                  <li
                    key={idx}
                    onClick={() => setSelectedInstrument(inst)}
                    className="cursor-pointer px-4 py-3 hover:bg-gray-100"
                  >
                    <div className="font-medium">
                      {inst.name} ({inst.symbol})
                    </div>
                    <div className="text-sm text-gray-500">
                      {inst.exchange} – ₹{inst.lastPrice}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Close Button at Bottom */}
          <div className="border-t text-right p-3">
            <button
              onClick={onClose}
              className="px-4 py-1.5 border border-gray-400 rounded hover:bg-gray-100 text-sm"
            >
              Close
            </button>
          </div>

          {/* Top-right × close */}
          <button
            onClick={onClose}
            className="absolute top-2 right-3 text-gray-500 hover:text-gray-700 text-xl"
          >
            &times;
          </button>
        </div>
      </div>

      {/* Instrument details popup */}
      <InstrumentDetailsModal
        isOpen={!!selectedInstrument}
        instrument={selectedInstrument}
        onClose={() => setSelectedInstrument(null)}
      />
    </>
  );
};

export default GTTModal;
