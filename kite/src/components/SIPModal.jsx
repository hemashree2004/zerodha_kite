import React, { useState } from 'react';
import basketIcon from '../assets/basket.jpeg'; // Adjust path if needed
import BasketModal from './BasketModal'; // Reuse this modal component

const CreateSIPModal = ({ isOpen, onClose, onCreate }) => {
  const [sipName, setSipName] = useState('');
  const [baskets, setBaskets] = useState([]); // Will later fetch from MongoDB
  const [isBasketModalOpen, setIsBasketModalOpen] = useState(false);

  const handleSIPCreate = () => {
    if (!sipName.trim()) return;

    onCreate({ sipName, selectedBasket: baskets[0] || null }); // Example with one basket
    setSipName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
      onClick={onClose}
    >
      <div
        className="bg-white w-[500px] p-6 rounded shadow-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-4">New SIP</h2>

        {/* SIP Name Input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-left mb-1">Name</label>
          <input
            type="text"
            value={sipName}
            onChange={(e) => setSipName(e.target.value)}
            placeholder="Enter SIP name"
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Baskets Section */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium">Baskets</label>
            <button
              className="text-blue-600 text-sm hover:underline"
              onClick={() => setIsBasketModalOpen(true)}
            >
              + New basket
            </button>
          </div>

          {/* Baskets UI */}
          {baskets.length === 0 ? (
            <div className="text-center text-gray-500 mt-4">
              <img
                src={basketIcon}
                alt="Basket"
                className="mx-auto w-20 mb-2 opacity-70"
              />
              <p className="text-sm font-medium">No baskets</p>
              <p className="text-xs text-gray-400 px-4">
                Create one or more baskets with the stocks you wish to schedule SIP transactions for before creating a SIP.
              </p>
              <button
                className="mt-3 px-4 py-1 bg-blue-600 text-white rounded"
                onClick={() => setIsBasketModalOpen(true)}
              >
                Create basket
              </button>
            </div>
          ) : (
            <ul className="border rounded px-4 py-2">
              {baskets.map((basket, index) => (
                <li key={index} className="text-left text-sm py-1">
                  {basket.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end mt-4 gap-3">
          <button onClick={onClose} className="text-gray-600 border px-4 py-2 rounded">
            Cancel
          </button>
          <button
            onClick={handleSIPCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Create SIP
          </button>
        </div>
      </div>

      {/* Nested Create Basket Modal */}
      <BasketModal
        isOpen={isBasketModalOpen}
        onClose={() => setIsBasketModalOpen(false)}
        onCreate={(basketName) => {
          setBaskets((prev) => [...prev, { name: basketName }]);
          setIsBasketModalOpen(false);
        }}
      />
    </div>
  );
};

export default CreateSIPModal;
