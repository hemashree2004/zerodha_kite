// components/BasketModal.jsx
import React, { useState } from 'react';
import axios from 'axios';

const BasketModal = ({ isOpen, onClose, onCreate, userId }) => {
  const [basketName, setBasketName] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!basketName.trim()) {
      setError("Basket name is required.");
      return;
    }

    try {
      const response = await axios.post(`/api/watchlist/${userId}/basket`, {
        basketName
      });

      onCreate(response.data); // callback to refresh UI if needed
      onClose(); // close modal
      setBasketName('');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || err.message || 'Something went wrong');
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-6 rounded shadow-xl w-96"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-4">Create Basket</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={basketName}
            onChange={(e) => setBasketName(e.target.value)}
            placeholder="Enter basket name"
            className="w-full px-4 py-2 border rounded mb-3"
          />
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BasketModal;
