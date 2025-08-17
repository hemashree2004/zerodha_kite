import React, { useEffect, useState } from 'react';
import BasketModal from '../../components/BasketModal';
import basketIcon from '../../assets/basket.jpeg';
import axios from 'axios';
import { jwtDecode } from "jwt-decode";
const BasketsTab = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [baskets, setBaskets] = useState([]);
  const [userId, setUserId] = useState(null);
 // replace or get dynamically from context or Redux

  const fetchBaskets = async () => {
    try {
      const res = await axios.get('/api/watchlist/view', {
        params: { userId }
      });
      setBaskets(res.data.watchlists || []);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const decoded = jwtDecode(token);
      setUserId(decoded.id); // Assuming your JWT has { id: "..." }
    } catch (error) {
      console.error("Invalid token", error);
    }
  }
}, []);
  useEffect(() => {
  if (userId) {
    fetchBaskets();
  }
}, [userId]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center text-gray-700">
      <img src={basketIcon} alt="Basket Icon" className="w-28 mb-6 opacity-70" />
      {baskets.length === 0 ? (
        <>
          <p className="mb-2 text-base">You haven't created any baskets.</p>
        </>
      ) : (
        <ul className="mb-4">
          {baskets.map((b, idx) => (
            <li key={idx} className="text-sm mb-1">{b.watchlistName}</li>
          ))}
        </ul>
      )}

      <button
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        onClick={() => setIsModalOpen(true)}
      >
        New basket
      </button>

      <BasketModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={fetchBaskets}
        userId={userId}
      />
    </div>
  );
};

export default BasketsTab;
