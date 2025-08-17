import React, { useState } from 'react';
import { Layers3 } from 'lucide-react';

const BuyOrderPreviewModal = ({ isOpen, onClose, price, instrumentName }) => {
  const [qty, setQty] = useState(1);
  const [exchange, setExchange] = useState('NSE');
  const [tabs, setTabs] = useState('Quick');
  const [intraday, setIntraday] = useState(false);
  const [orderType, setOrderType] = useState('Market'); // default selection
  const [legs, setLegs] = useState(1);
  // Ensure defaults (in your useState)
  
  const handleQtyChange = (e) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val) && val > 0) setQty(val);
  };

  const handleQtyStep = (step) => {
    setQty((prev) => Math.max(1, prev + step));
  };

  const renderTabContent = () => {
    switch (tabs) {
      case 'Quick':
        return (
          <>
            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                checked={intraday}
                onChange={() => setIntraday(!intraday)}
              />
              Intraday
            </label>
          </>
        );
      case 'Regular':
        return <div className="text-gray-700">Regular Order Options (e.g. Limit/Market selection)</div>;
      case 'MTF':
        return <div className="text-gray-700">Margin Trading Facility (MTF) Settings</div>;
      case 'Iceberg':
        return <div className="text-gray-700">Iceberg Order Configuration (leg count, qty per leg)</div>;
      case 'Cover':
        return <div className="text-gray-700">Cover Order Stop-loss Settings</div>;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black opacity-30" onClick={onClose} aria-hidden="true" />
      <div className="bg-white rounded-lg shadow-lg w-96 relative z-50 font-sans">
        {/* Header */}
        <div className="bg-blue-500 text-white px-4 py-2 rounded-t flex justify-between items-start">
          <div>
            <div className="font-semibold text-sm">{instrumentName}</div>
            <div className="flex gap-4 text-xs mt-1">
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  value="BSE"
                  checked={exchange === 'BSE'}
                  onChange={() => setExchange('BSE')}
                />
                BSE ₹{(price + 0.3).toFixed(2)}
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  value="NSE"
                  checked={exchange === 'NSE'}
                  onChange={() => setExchange('NSE')}
                />
                NSE ₹{price.toFixed(2)}
              </label>
            </div>
          </div>
          <div className="pt-1">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-10 h-5 bg-gray-300 peer-checked:bg-blue-600 rounded-full peer transition-all"></div>
            </label>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b text-sm font-medium text-center text-gray-500">
          {['Quick', 'Regular', 'MTF', 'Iceberg', 'Cover'].map((tab) => (
            <button
              key={tab}
              onClick={() => setTabs(tab)}
              className={`flex-1 py-2 transition-colors duration-200 ${
                tabs === tab
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                  : 'text-gray-500 hover:text-blue-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Form */}
        <div className="p-4 space-y-4 text-sm">
          {/* Qty */}
          <div>
            <label className="text-gray-600 mb-1 block">Qty.</label>
            <div className="relative flex items-center">
              <input
                type="number"
                value={qty}
                min={1}
                onChange={handleQtyChange}
                className="w-full border rounded px-3 py-1.5 pr-10"
              />
              <div className="absolute right-2 flex flex-col items-center text-xs">
                <button onClick={() => handleQtyStep(1)} className="hover:text-blue-600">▲</button>
                <button onClick={() => handleQtyStep(-1)} className="hover:text-blue-600">▼</button>
              </div>
              <Layers3 className="absolute right-8 text-gray-400" size={14} />
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="text-gray-600 mb-1 block">Price</label>
            <div className="relative">
              <input
                type="number"
                value={price}
                readOnly
                className="w-full border px-3 py-1.5 rounded bg-gray-100 text-gray-700 pr-10"
              />
              <button
                onClick={onClose}
                className="absolute top-1 right-2 text-gray-500 hover:text-black text-lg"
              >
                ×
              </button>
            </div>
          </div>
{(tabs === 'Regular' || tabs === 'Iceberg' || tabs === 'Cover') && (
  <div className="text-sm text-gray-700 space-y-3">
    {/* First row: Intraday/Longterm + Advanced */}
    <div className="flex justify-between items-center">
      <div className="flex gap-6">
        <label className="flex items-center gap-1">
          <input type="radio" name="segment" disabled />
          Intraday
        </label>
        <label className="flex items-center gap-1">
          <input type="radio" name="segment" checked readOnly />
          Longterm
        </label>
      </div>
      <div className="text-xs text-blue-600 cursor-pointer">Advanced ▾</div>
    </div>

{/* Second row: Qty | Market Price | Trigger Price */}
<div className="flex items-center gap-4">
  {/* Qty */}
  <div className="flex flex-col">
    <span className="text-xs text-gray-500 mb-1">Qty.</span>
    <div className="relative w-[80px]">
      <input
        type="number"
        value={qty}
        onChange={handleQtyChange}
        min={1}
        className="w-full border px-2 py-1 rounded pr-6"
      />
      <Layers3 className="absolute right-1 top-2 text-gray-400" size={12} />
    </div>
  </div>

  {/* Market Price */}
  <div className="flex flex-col">
    <span className="text-xs text-gray-500 mb-1">Market price</span>
    <input
      type="number"
      value={['Limit', 'SL'].includes(orderType) ? price : ''}
      onChange={(e) => setPrice(Number(e.target.value))}
      disabled={!['Limit', 'SL'].includes(orderType)}
      className={`w-[120px] border px-2 py-1 rounded ${
        !['Limit', 'SL'].includes(orderType) ? 'bg-gray-100 text-gray-400' : ''
      }`}
      placeholder="0"
    />
  </div>

  {/* Trigger Price */}
  <div className="flex flex-col">
    <span className="text-xs text-gray-500 mb-1">Trigger price</span>
    <input
      type="number"
      value={['SL', 'SL-M'].includes(orderType) ? triggerPrice : ''}
      onChange={(e) => setTriggerPrice(Number(e.target.value))}
      disabled={!['SL', 'SL-M'].includes(orderType)}
      className={`w-[120px] border px-2 py-1 rounded ${
        !['SL', 'SL-M'].includes(orderType) ? 'bg-gray-100 text-gray-400' : ''
      }`}
      placeholder="0"
    />
  </div>
</div>
{/* Iceberg-specific UI */}
    {tabs === 'Iceberg' && (
      <div className="mt-4">
        <label className="text-xs text-gray-500 mb-1 block">Number of legs</label>
        <div className="relative flex items-center w-[100px]">
          <button
            onClick={() => setLegs((prev) => Math.max(1, prev - 1))}
            className="px-2 py-1 bg-gray-200 rounded-l hover:bg-gray-300"
          >
            −
          </button>
          <input
            type="number"
            value={legs}
            min={1}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              if (!isNaN(val) && val > 0) setLegs(val);
            }}
            className="w-full text-center border-t border-b border-gray-300 py-1"
          />
          <button
            onClick={() => setLegs((prev) => prev + 1)}
            className="px-2 py-1 bg-gray-200 rounded-r hover:bg-gray-300"
          >
            +
          </button>
        </div>
      </div>
    )}
{/* Third row: Market, Limit, SL, SL-M */}
<div className="flex gap-6 mt-3">
  {['Market', 'Limit', 'SL', 'SL-M'].map((type) => (
    <label key={type} className="flex items-center gap-1 text-sm">
      <input
        type="radio"
        name="orderType"
        value={type}
        checked={orderType === type}
        onChange={(e) => setOrderType(e.target.value)}
      />
      {type}
    </label>
  ))}
</div>

    {/* Fourth row: Stoploss, Target */}
    <div className="flex items-center gap-6">
      <label className="flex items-center gap-1">
        <input type="checkbox" />
        Stoploss
        <input
          type="text"
          placeholder="%"
          className="w-[50px] text-right px-1 py-0.5 border rounded text-xs"
        />
      </label>

      <label className="flex items-center gap-1">
        <input type="checkbox" />
        Target
        <input
          type="text"
          placeholder="%"
          className="w-[50px] text-right px-1 py-0.5 border rounded text-xs"
        />
      </label>
    </div>

    {/* Fifth row: Required & Available */}
    {/* <div className="text-xs text-gray-500 mt-2 flex items-center justify-between">
      <div>
        Req. ₹{(price * qty).toFixed(2)} + {(qty * 1.34).toFixed(2)}
        <span className="ml-4">Avail. ₹0.00</span>
        <button className="text-blue-600 ml-2">↻</button>
      </div>
    </div> */}
  </div>
)}
{tabs === 'MTF' && (
  <div className="w-full h-full flex items-center justify-center">
    <div className="bg-white shadow-md rounded-md p-6 max-w-md w-full border">
      <h2 className="text-lg font-semibold mb-2">Enable MTF</h2>

      <p className="text-sm mb-4">
        Margin Trading Facility (MTF) enables buying of stocks with partial funds, 
        with Zerodha loaning the rest.{" "}
        <a href="#" className="text-blue-600 underline">Read more.</a>
      </p>

      <div className="flex items-start gap-2 text-sm text-red-600 mb-6">
        <span className="text-xl leading-none">⚠️</span>
        <span>
          Activate Demat Debit and Pledge Instruction (DDPI) to enable MTF.{" "}
          <a href="#" className="text-blue-600 underline">Read more.</a>
        </span>
      </div>

      <div className="flex justify-between">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Continue
        </button>
        <button
          onClick={() => setTabs('Regular')}
          className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-100"
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}

          {/* Footer */}
          <div className="text-xs text-gray-500 mt-2">
            Req. ₹{(price * qty).toFixed(2)} + {(qty * 0.01).toFixed(2)} &nbsp;&nbsp;&nbsp;Avail. ₹0.00
            <button className="text-blue-600 ml-2">↻</button>
          </div>

          <div className="pt-2 space-y-2">
            <button
              className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 text-sm"
              onClick={() => alert(`Placed order for ${qty} @ ₹${price}`)}
            >
              Buy
            </button>
            <button
              className="border w-full py-2 rounded hover:bg-gray-100 text-sm"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyOrderPreviewModal;