import React, { useState, useEffect } from 'react';

const GTTCreateModal = ({ symbol, price, defaultTriggerPrice, onClose }) => {
  const [transactionType, setTransactionType] = useState("Sell");
  const [triggerType, setTriggerType] = useState("Single");
  const [triggerPrice, setTriggerPrice] = useState(defaultTriggerPrice);
  const [orderPrice, setOrderPrice] = useState(defaultTriggerPrice);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setOrderPrice(parseFloat((defaultTriggerPrice * quantity).toFixed(2)));
  }, [quantity, defaultTriggerPrice]);

  const handlePlace = () => {
    console.log({
      symbol,
      transactionType,
      triggerType,
      triggerPrice,
      orderPrice,
      quantity,
      onClose
    });
  };

  return (
    <div className={`w-[720px] bg-white p-6 rounded-lg shadow-md font-['Segoe_UI'] ${transactionType === 'Buy' ? 'buy' : 'sell'}`}>
      <div className="mb-5">
        <h2 className="text-xl font-semibold">
          {symbol}
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded ml-2">NSE</span>
          <span className="ml-2 text-gray-700 text-base">{price}</span>
        </h2>
      </div>

      <div className="flex flex-wrap justify-between border-b border-gray-200 pb-3 mb-5">
        <div className="flex flex-col mr-4 min-w-[90px]">
          <label className="font-medium mb-1">Transaction type</label>
          <div className="flex gap-5 items-center">
            <label className="flex items-center gap-1">
              <input type="radio" name="tx" checked={transactionType === 'Buy'} onChange={() => setTransactionType('Buy')} /> Buy
            </label>
            <label className="flex items-center gap-1">
              <input type="radio" name="tx" checked={transactionType === 'Sell'} onChange={() => setTransactionType('Sell')} /> Sell
            </label>
          </div>
        </div>

        <div className="flex flex-col min-w-[90px]">
          <label className="font-medium mb-1">Trigger type</label>
          <div className="flex gap-5 items-center">
            <label className="flex items-center gap-1">
              <input type="radio" name="trigger" checked={triggerType === 'Single'} onChange={() => setTriggerType('Single')} /> Single
            </label>
            <label className="flex items-center gap-1">
              <input type="radio" name="trigger" checked={triggerType === 'OCO'} onChange={() => setTriggerType('OCO')} /> OCO
            </label>
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-5">The order is placed when the Last Traded Price (LTP) crosses the trigger price. Can be used to enter or exit a position.</p>

      <div className="flex flex-wrap items-end gap-5 mb-5">
        <div className="flex flex-col min-w-[90px]">
          <label className="font-medium mb-1">Trigger price</label>
          <input type="number" value={triggerPrice} onChange={(e) => setTriggerPrice(parseFloat(e.target.value))} className="p-1 border border-gray-300 rounded" />
        </div>

        <div className="mt-6 text-sm text-gray-500">Places order →</div>

        <div className="flex gap-2 mt-6">
          <span className="px-3 py-1 bg-blue-100 rounded-full text-sm font-medium">CNC</span>
          <span className="px-3 py-1 bg-blue-100 rounded-full text-sm font-medium">LIMIT</span>
        </div>

        <div className="flex flex-col min-w-[90px]">
          <label className="font-medium mb-1">Qty.</label>
          <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} className="p-1 border border-gray-300 rounded" />
        </div>

        <div className="flex flex-col min-w-[90px]">
          <label className="font-medium mb-1">Price</label>
          <input type="number" value={orderPrice} readOnly className="p-1 border border-gray-300 rounded bg-gray-100" />
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-5">
        By placing, I agree to the <a href="#" className="text-blue-600">terms</a> and accept that trigger executions are not guaranteed.
        {transactionType === 'Sell' && (
          <> Sell orders will not go through without <a href="#" className="text-blue-600">CDSL authorization</a>.</>
        )} This trigger expires on <strong>2026-07-21</strong>.
      </p>

      <div className="flex justify-end gap-3">
        <button className={`px-5 py-2 font-semibold text-white rounded ${transactionType === 'Buy' ? 'bg-blue-600' : 'bg-orange-500'}`} onClick={handlePlace}>Place</button>
        <button className="px-5 py-2 border border-gray-300 rounded bg-white" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default GTTCreateModal;
