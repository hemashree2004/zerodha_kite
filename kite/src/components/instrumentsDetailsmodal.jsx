import React, { useState } from 'react';
import GTTCreateModal from './GTTCreateModal'; // ✅ Import your modal component
import BuyOrderPreviewModal from './BuyOrderPreviewModal';

const InstrumentDetailModal = ({ instrument, onClose }) => {
  const [showGTTModal, setShowGTTModal] = useState(false);
  const [showBuyPreview, setShowBuyPreview] = useState(false);

  if (!instrument) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white w-[800px] rounded-lg p-6 shadow-lg relative max-h-[90vh] overflow-y-auto">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl"
        >
          &times;
        </button>

        {/* Header */}
        <div className="mb-4 border-b pb-3">
          <h2 className="text-xl font-semibold">
            {instrument.name}{' '}
            <span className="text-sm text-gray-500">{instrument.exchange}</span>
          </h2>
          <div className="text-lg font-bold mt-1">
            ₹{instrument.lastPrice}{' '}
            <span className="text-green-600 text-sm">
              +{instrument.change} (+{instrument.percentChange}%)
            </span>
          </div>
        </div>

        {/* Bid/Offer Table */}
        <div className="border rounded mb-4 p-4">
          <div className="grid grid-cols-7 text-xs font-semibold text-gray-600 border-b pb-2 mb-2">
            <div>Bid</div><div>Orders</div><div>Qty.</div>
            <div>Offer</div><div>Orders</div><div>Qty.</div>
            <div></div>
          </div>
          <div className="grid grid-cols-7 gap-2 text-sm">
            {[...Array(5)].map((_, i) => (
              <React.Fragment key={i}>
                <div className="text-blue-600">0.00</div>
                <div>0</div>
                <div>0</div>
                <div className="text-red-600">{i === 0 ? instrument.lastPrice : "0.00"}</div>
                <div>{i === 0 ? 7 : 0}</div>
                <div>{i === 0 ? 249 : 0}</div>
                <div></div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border rounded p-4 mb-4 text-sm text-gray-700">
          <div><span className="font-semibold">Open:</span> ₹{instrument.open}</div>
          <div><span className="font-semibold">High:</span> ₹{instrument.high}</div>
          <div><span className="font-semibold">Low:</span> ₹{instrument.low}</div>
          <div><span className="font-semibold">Prev. Close:</span> ₹{instrument.prevClose}</div>
          <div><span className="font-semibold">Volume:</span> {instrument.volume}</div>
          <div><span className="font-semibold">Avg. Price:</span> ₹{instrument.avgPrice}</div>
          <div><span className="font-semibold">Lower Circuit:</span> ₹{instrument.lowerCircuit}</div>
          <div><span className="font-semibold">Upper Circuit:</span> ₹{instrument.upperCircuit}</div>
          <div><span className="font-semibold">LTT:</span> {new Date(instrument.ltt).toLocaleString()}</div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-between mt-6 border-t pt-4">
          <button
            onClick={() => setShowGTTModal(true)}
            className="border border-blue-600 text-blue-600 px-4 py-1 rounded hover:bg-blue-50"
          >
            Create GTT
          </button>

          <div className="space-x-2">
            <button
              className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
              onClick={() => setShowBuyPreview(true)} // ✅ Step 3
            >
              Buy
            </button>
            <button className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700">
              Sell
            </button>
            <button
              onClick={onClose}
              className="border px-4 py-1 rounded text-gray-600 hover:bg-gray-100"
            >
              Close
            </button>
          </div>
        </div>

        {/* GTT Modal - Show if toggled */}
        {showGTTModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <GTTCreateModal
              symbol={instrument.symbol}
              defaultTriggerPrice={instrument.defaultGTTPrice}
              price={instrument.defaultGTTPrice}
              onClose={() => setShowGTTModal(false)}
            />
          </div>
        )}
        {showBuyPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <BuyOrderPreviewModal
              symbol={instrument.symbol}
              price={instrument.defaultGTTPrice}
              quantity={1}
              transactionType="Buy"
              onClose={() => setShowBuyPreview(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default InstrumentDetailModal;
